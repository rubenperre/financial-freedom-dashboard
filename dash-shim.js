// A small stand-in for the `dash` object that the claude.ai dashboard runtime gives the page, so the same page files
// run on GitHub Pages. It only has what the page calls: data, draw, calc, onData and colors, plus `load` for the unlock step.
(() => {
  const datasets = new Map();
  const calculations = [];
  const drawings = new Map();
  const listeners = [];

  const LOADING = Object.freeze({ status: 'loading', data: [] });

  const runCalculations = () => {
    for (const { id, inputs, fn } of calculations) {
      const inputStates = inputs.map((inputId) => datasets.get(inputId) ?? LOADING);
      if (inputStates.some((state) => state.status !== 'ok')) continue;
      datasets.set(id, { status: 'ok', data: fn(...inputStates.map((state) => state.data)) });
    }
  };

  const drawNamed = (name, drawFunction) => {
    for (const element of document.querySelectorAll(`[data-draw="${name}"]`)) drawFunction(element);
  };

  const refresh = () => {
    runCalculations();
    for (const [name, drawFunction] of drawings) drawNamed(name, drawFunction);
    for (const listener of listeners) listener();
  };

  globalThis.dash = {
    // Lets the page's own chart colour the positive bars; negative bars keep the stylesheet colour.
    colors: ['#2f6f9f'],
    data: (id) => datasets.get(id) ?? LOADING,
    draw: (name, drawFunction) => {
      drawings.set(name, drawFunction);
      drawNamed(name, drawFunction);
    },
    calc: (id, { inputs, fn }) => calculations.push({ id, inputs, fn }),
    onData: (listener) => listeners.push(listener),
    // `rowsById` is { datasetId: [row, ...] }. Used once, after the password was accepted.
    load: (rowsById) => {
      for (const [id, rows] of Object.entries(rowsById)) datasets.set(id, { status: 'ok', data: rows });
      refresh();
    },
    fail: (id) => {
      datasets.set(id, { status: 'error', data: [] });
      refresh();
    },
  };
})();
