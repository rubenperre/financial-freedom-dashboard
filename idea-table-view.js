// The idea pipeline table body.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { ideaWords, states, tableCells } = page;

  const drawIdeaRows = (tableBody) => {
    tableBody.replaceChildren();
    const rows = states.rowsOf('ideas');
    if (!rows) return;
    for (const idea of rows) {
      const row = tableCells.createRow(idea.slug);
      tableCells.appendCell(row, idea.title);
      tableCells.appendCell(row, ideaWords.stage(idea));
      tableCells.appendCell(row, idea.date);
      tableBody.append(row);
    }
  };

  page.registerIdeaTableView = () => dash.draw('ideasBody', drawIdeaRows);
})();
