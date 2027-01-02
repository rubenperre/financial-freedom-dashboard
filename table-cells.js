// Rows and cells for the drawn tables.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  // `data-key` is how the dashboard ties a drawn row to its dataset row.
  const createRow = (key) => {
    const row = document.createElement('tr');
    row.dataset.key = key;
    return row;
  };

  const appendCell = (row, text, ...modifiers) => {
    const cell = document.createElement('td');
    cell.textContent = text;
    cell.className = ['table__cell', ...modifiers].filter(Boolean).join(' ');
    row.append(cell);
  };

  const signModifier = (value) => {
    if (value < 0) return 'table__cell--negative';
    if (value > 0) return 'table__cell--positive';
    return '';
  };

  page.tableCells = { createRow, appendCell, signModifier };
})();
