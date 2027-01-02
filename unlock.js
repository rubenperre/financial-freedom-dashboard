// Last script of the published page: asks for the password, decrypts data.enc.json and hands the rows to the page.
(() => {
  const { decryptBundle } = globalThis.financialFreedomSite;
  const form = document.getElementById('unlock-form');
  const message = document.getElementById('unlock-message');
  const page = document.querySelector('main');

  // The page stays hidden until the data is decrypted, so nobody sees empty placeholders.
  page.hidden = true;

  let bundlePromise = null;
  const loadBundle = () => {
    bundlePromise ??= fetch('data.enc.json').then((response) => {
      if (!response.ok) throw new Error(`data.enc.json answered ${response.status}`);
      return response.json();
    });
    return bundlePromise;
  };

  const readRows = async (password) => {
    try {
      return JSON.parse(await decryptBundle(await loadBundle(), password));
    } catch {
      bundlePromise = null;
      return null;
    }
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    message.textContent = 'Unlocking…';
    const rows = await readRows(form.elements.password.value);
    if (!rows) {
      message.textContent = 'Wrong password, or the data could not be loaded.';
      return;
    }
    form.elements.password.value = '';
    form.hidden = true;
    page.hidden = false;
    globalThis.dash.load(rows);
  });
})();
