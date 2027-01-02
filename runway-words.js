// The words the runway tile shows. The runway basis comes from the builder: "not_started", "ledger" or "assumed EUR … per month".
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  page.runwayWords = {
    // `days` is null until the Claude Pro clock has started.
    value: (days) => (days == null ? 'not started' : page.format.wholeNumber(days)),
    note: (basis) => {
      if (basis === 'not_started') return 'Starts when fund money first leaves the pocket';
      if (basis === 'ledger') return 'Based on the booked Claude Pro price';
      // An assumed price is already a sentence, so it passes through.
      return basis;
    },
  };
})();
