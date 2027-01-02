// The profit and loss per stream table body.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { format, states, tableCells } = page;

  const drawStreamRows = (tableBody) => {
    tableBody.replaceChildren();
    const rows = states.rowsOf('streams');
    if (!rows) return;
    for (const stream of rows) {
      const row = tableCells.createRow(stream.stream);
      tableCells.appendCell(row, stream.stream);
      tableCells.appendCell(row, format.money(stream.net), 'table__cell--number', tableCells.signModifier(stream.net));
      tableBody.append(row);
    }
  };

  page.registerStreamTableView = () => dash.draw('streamsBody', drawStreamRows);
})();
