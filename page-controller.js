// Last script of the page: connects every view and the visibility controller to the dashboard's data.
(() => {
  const page = globalThis.financialFreedomPage;

  page.registerKpiView();
  page.registerIdeaCountsView();
  page.registerStreamTableView();
  page.registerIdeaTableView();
  page.registerMonthlyNetChartView();
  page.registerVisibilityController();
})();
