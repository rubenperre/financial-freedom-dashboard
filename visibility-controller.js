// Shows or hides the failed banner, the empty-state notes and the tables, from the data. It only sets `hidden`.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { states } = page;

  // The page may have lost an element (it can be edited by hand), so a missing one is skipped.
  const setHidden = (elementId, hidden) => {
    const element = document.getElementById(elementId);
    if (element) element.hidden = hidden;
  };

  // `name` is the list's id prefix: `<name>-empty` is the note, `<name>-table` the table.
  const showListOrEmptyNote = (name, rows) => {
    if (!rows) return;
    setHidden(`${name}-empty`, rows.length > 0);
    setHidden(`${name}-table`, rows.length === 0);
  };

  const updateVisibility = () => {
    const [kpis] = states.rowsOf('kpis') ?? [];
    if (kpis) setHidden('failed-banner', kpis.failed !== true);
    showListOrEmptyNote('streams', states.rowsOf('streams'));
    showListOrEmptyNote('ideas', states.rowsOf('ideas'));
  };

  page.registerVisibilityController = () => dash.onData(updateVisibility);
})();
