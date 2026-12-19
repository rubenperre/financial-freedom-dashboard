// The words the idea table shows for an idea's stage.
(() => {
  const page = (globalThis.financialFreedomPage ??= {});

  const STAGE_WORDS = { inbox: 'Inbox', approved: 'Approved', denied: 'Denied', running: 'Running' };

  page.ideaWords = {
    stages: Object.keys(STAGE_WORDS),
    stage: (idea) => STAGE_WORDS[idea.status] || idea.status,
  };
})();
