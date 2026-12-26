// What a drawing shows while its dataset is loading, empty or failed. Needs the dashboard's `dash` global.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  const PLACEHOLDER = '—';

  const createLoadError = () => {
    const line = document.createElement('span');
    line.className = 'load-error';
    line.textContent = 'Failed to load';
    return line;
  };

  // The dataset's rows, or null while it is not loaded (or failed).
  const rowsOf = (datasetId) => {
    const state = dash.data(datasetId);
    return state.status === 'ok' ? state.data : null;
  };

  // The dataset's rows. When there are none to draw, the element gets the error line or the placeholder and this returns null.
  const rowsOrPlaceholder = (element, datasetId) => {
    const state = dash.data(datasetId);
    if (state.status === 'error') {
      element.replaceChildren(createLoadError());
      return null;
    }
    if (state.status !== 'ok' || !state.data.length) {
      element.textContent = PLACEHOLDER;
      return null;
    }
    return state.data;
  };

  page.states = { placeholder: PLACEHOLDER, rowsOf, rowsOrPlaceholder };
})();
