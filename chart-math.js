// Pure numbers behind the monthly net chart. It does not use d3, so Node can test it.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  const MONTH_LABEL_WIDTH = 64;
  const TOOLTIP_OFFSET_X = 12;
  const TOOLTIP_OFFSET_Y = 8;

  page.chartMath = {
    // The axis always includes zero; when every value is zero it spans -1 to 1 so the zero line sits in the middle.
    valueExtent: (values) => {
      const lowest = Math.min(0, ...values);
      const highest = Math.max(0, ...values);
      return lowest === highest ? [-1, 1] : [lowest, highest];
    },

    // Show every nth month label so labels never overlap.
    monthLabelStep: (bandStep) => Math.max(1, Math.ceil(MONTH_LABEL_WIDTH / bandStep)),

    // Puts the tooltip beside the pointer and keeps it inside the chart box.
    tooltipPosition: ({ pointerX, pointerY, box, tooltipSize }) => {
      const left = pointerX - box.left + TOOLTIP_OFFSET_X;
      const top = pointerY - box.top - tooltipSize.height - TOOLTIP_OFFSET_Y;
      return {
        left: Math.min(Math.max(left, 0), Math.max(0, box.width - tooltipSize.width)),
        top: Math.min(Math.max(top, 0), Math.max(0, box.height - tooltipSize.height)),
      };
    },
  };
})();
