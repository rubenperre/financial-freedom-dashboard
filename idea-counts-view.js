// How many ideas sit in each pipeline stage.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});
  const { format, ideaWords, states } = page;

  const createDrawing = (stage) => (element) => {
    const rows = states.rowsOrPlaceholder(element, 'ideaCounts');
    if (!rows) return;
    const row = rows.find((entry) => entry.status === stage);
    element.textContent = row ? format.wholeNumber(row.count) : states.placeholder;
  };

  page.registerIdeaCountsView = () => {
    // The dashboard shows readers this function's text and runs it on its own, so it cannot use ideaWords.stages.
    dash.calc('ideaCounts', {
      inputs: ['ideas'],
      title: 'Ideas per stage',
      description: 'Number of idea files in each pipeline stage.',
      fn: (ideas) => ['inbox', 'approved', 'denied', 'running'].map((status) => ({
        status,
        count: ideas.filter((idea) => idea.status === status).length,
      })),
    });
    for (const stage of ideaWords.stages) dash.draw(`${stage}Count`, createDrawing(stage));
  };
})();
