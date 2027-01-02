// Number and month formatting for the dashboard page. It does not use d3, so Node can test it.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  const moneyFormat = new Intl.NumberFormat('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tickFormat = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
  const wholeNumberFormat = new Intl.NumberFormat('en', { maximumFractionDigits: 0 });
  const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' });

  const withTypographicMinus = (text) => text.replace('-', '−');

  page.format = {
    money: (value) => withTypographicMinus(moneyFormat.format(value)),
    tick: (value) => withTypographicMinus(tickFormat.format(value)),
    wholeNumber: (value) => withTypographicMinus(wholeNumberFormat.format(value)),
    // monthKey is "YYYY-MM", as the ledger months carry it.
    monthLabel: (monthKey) => monthFormat.format(new Date(`${monthKey}-01T00:00:00Z`)),
  };
})();
