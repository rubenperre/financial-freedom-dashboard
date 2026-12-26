// The key figures: the takeaway sentence and the tiles. Every figure is a drawing named after its use.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { format, runwayWords, states } = page;

  const KPI_FIELDS = {
    balance: { column: 'balance', format: format.money },
    pocket: { column: 'pocket', format: format.money },
    buffer: { column: 'buffer', format: format.money },
    freeToInvest: { column: 'freeToInvest', format: format.money },
    runway: { column: 'runwayDays', format: runwayWords.value },
    basis: { column: 'runwayBasis', format: runwayWords.note },
    monthNet: { column: 'monthNet', format: format.money },
    month: { column: 'month', format: String },
    asOf: { column: 'asOf', format: String },
  };

  const markSign = (element, value) => {
    element.classList.toggle('tile__value--negative', value < 0);
    element.classList.toggle('tile__value--positive', value > 0);
  };

  const createDrawing = (name, { column, format: formatValue }) => (element) => {
    const [row] = states.rowsOrPlaceholder(element, 'kpis') ?? [];
    if (!row) return;
    element.textContent = formatValue(row[column]);
    if (name === 'monthNet') markSign(element, row[column]);
  };

  page.registerKpiView = () => {
    for (const [name, definition] of Object.entries(KPI_FIELDS)) dash.draw(name, createDrawing(name, definition));
  };
})();
