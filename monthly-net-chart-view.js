// The monthly net bar chart, drawn with d3 inside the dashboard. The numbers behind it live in chart-math.js.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { chartMath, format, states } = page;

  const CHART_HEIGHT = 224;
  const MARGIN = { top: 12, right: 12, bottom: 28 };
  const TICK_COUNT = 4;
  const MAX_BAR_WIDTH = 32;
  const AXIS_LABEL_GAP = 12;

  const createSvg = (width) =>
    d3.create('svg')
      .attr('width', '100%')
      .attr('viewBox', `0 0 ${width} ${CHART_HEIGHT}`)
      .attr('role', 'img')
      .attr('aria-label', 'Net result per month');

  const createTooltip = () => {
    const tooltip = document.createElement('span');
    tooltip.className = 'chart-tooltip';
    tooltip.setAttribute('role', 'tooltip');
    tooltip.hidden = true;
    return tooltip;
  };

  // The svg must already be in the page for getComputedTextLength to work.
  const measureWidestTick = (svg, ticks) => {
    const probe = svg.append('text').attr('class', 'chart__tick');
    const widths = ticks.map((tick) => {
      probe.text(format.tick(tick));
      return probe.node().getComputedTextLength();
    });
    probe.remove();
    return Math.max(0, ...widths);
  };

  const drawGridLines = (svg, ticks, plot) => {
    svg.append('g').selectAll('line').data(ticks).join('line')
      .attr('class', 'chart__grid-line')
      .attr('x1', plot.left).attr('x2', plot.right)
      .attr('y1', (tick) => plot.netScale(tick)).attr('y2', (tick) => plot.netScale(tick));
  };

  const drawTickLabels = (svg, ticks, plot) => {
    svg.append('g').selectAll('text').data(ticks).join('text')
      .attr('class', 'chart__tick')
      .attr('x', plot.left - 8).attr('y', (tick) => plot.netScale(tick))
      .attr('text-anchor', 'end').attr('dominant-baseline', 'middle')
      .text(format.tick);
  };

  const drawZeroLine = (svg, plot) => {
    svg.append('line')
      .attr('class', 'chart__zero-line')
      .attr('x1', plot.left).attr('x2', plot.right)
      .attr('y1', plot.netScale(0)).attr('y2', plot.netScale(0));
  };

  const drawMonthLabels = (svg, months, plot) => {
    const step = chartMath.monthLabelStep(plot.monthScale.step());
    svg.append('g').selectAll('text').data(months.filter((month, index) => index % step === 0)).join('text')
      .attr('class', 'chart__tick')
      .attr('x', (month) => plot.monthScale(month.month) + plot.monthScale.bandwidth() / 2)
      .attr('y', CHART_HEIGHT - 8)
      .attr('text-anchor', 'middle')
      .text((month) => month.label);
  };

  const drawBars = (svg, months, plot) => {
    const barWidth = Math.min(plot.monthScale.bandwidth(), MAX_BAR_WIDTH);
    svg.append('g').selectAll('rect').data(months).join('rect')
      .attr('class', (month) => (month.net < 0 ? 'chart__bar chart__bar--loss' : 'chart__bar'))
      .attr('x', (month) => plot.monthScale(month.month) + (plot.monthScale.bandwidth() - barWidth) / 2)
      .attr('width', barWidth)
      .attr('y', (month) => plot.netScale(Math.max(0, month.net)))
      .attr('height', (month) => Math.abs(plot.netScale(month.net) - plot.netScale(0)))
      .attr('rx', 2)
      .style('fill', (month) => (month.net < 0 ? null : dash.colors[0]));
  };

  const showTooltip = (container, tooltip, event, month) => {
    const lines = [
      [`${month.label}${month.closed ? '' : ' (open)'}`, 'chart-tooltip__line chart-tooltip__month'],
      [`Net ${format.money(month.net)}`, 'chart-tooltip__line'],
      [`Income ${format.money(month.income)}, costs ${format.money(month.costs)}`, 'chart-tooltip__line'],
    ];
    tooltip.replaceChildren(...lines.map(([text, className]) => {
      const line = document.createElement('span');
      line.className = className;
      line.textContent = text;
      return line;
    }));
    tooltip.hidden = false;
    const position = chartMath.tooltipPosition({
      pointerX: event.clientX,
      pointerY: event.clientY,
      box: container.getBoundingClientRect(),
      tooltipSize: { width: tooltip.offsetWidth, height: tooltip.offsetHeight },
    });
    tooltip.style.left = `${position.left}px`;
    tooltip.style.top = `${position.top}px`;
  };

  // Transparent bands over each month, so the whole column is hoverable, not only the bar.
  const drawHoverBands = (svg, months, plot, container, tooltip) => {
    svg.append('g').selectAll('rect').data(months).join('rect')
      .attr('class', 'chart__hover-band')
      .attr('x', (month) => plot.monthScale(month.month) - plot.monthScale.step() * plot.monthScale.paddingInner() / 2)
      .attr('width', plot.monthScale.step())
      .attr('y', plot.top)
      .attr('height', plot.bottom - plot.top)
      .on('pointermove', (event, month) => showTooltip(container, tooltip, event, month))
      .on('pointerleave', () => { tooltip.hidden = true; });
  };

  const drawMonthlyNet = (container) => {
    const rows = states.rowsOrPlaceholder(container, 'months');
    if (!rows) return;
    const months = rows.map((row) => ({ ...row, label: format.monthLabel(row.month) }));
    const width = container.clientWidth || 320;
    const svg = createSvg(width);
    const tooltip = createTooltip();
    container.replaceChildren(svg.node(), tooltip);

    const bottom = CHART_HEIGHT - MARGIN.bottom;
    const netScale = d3.scaleLinear(chartMath.valueExtent(months.map((month) => month.net)), [bottom, MARGIN.top]).nice();
    const ticks = netScale.ticks(TICK_COUNT);
    const left = Math.ceil(measureWidestTick(svg, ticks)) + AXIS_LABEL_GAP;
    const right = width - MARGIN.right;
    const monthScale = d3.scaleBand(months.map((month) => month.month), [left, right]).padding(0.4);
    const plot = { monthScale, netScale, left, right, top: MARGIN.top, bottom };

    drawGridLines(svg, ticks, plot);
    drawTickLabels(svg, ticks, plot);
    drawZeroLine(svg, plot);
    drawMonthLabels(svg, months, plot);
    drawBars(svg, months, plot);
    drawHoverBands(svg, months, plot, container, tooltip);
  };

  page.registerMonthlyNetChartView = () => dash.draw('monthlyNet', drawMonthlyNet);
})();
