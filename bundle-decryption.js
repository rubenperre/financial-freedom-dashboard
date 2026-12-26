// Decrypts the bundle that src/models/encrypt-bundle.ts writes, with the browser's Web Crypto.
(() => {
  const site = (globalThis.financialFreedomSite ??= {});

  const decodeBase64 = (text) => Uint8Array.from(atob(text), (character) => character.charCodeAt(0));

  const deriveKey = async (bundle, password) => {
    const passwordKey = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const pbkdf2 = { name: 'PBKDF2', hash: 'SHA-256', salt: decodeBase64(bundle.salt), iterations: bundle.iterations };
    return crypto.subtle.deriveKey(pbkdf2, passwordKey, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  };

  // Rejects when the password is wrong: AES-GCM checks its tag, so a wrong key never returns text.
  site.decryptBundle = async (bundle, password) => {
    const key = await deriveKey(bundle, password);
    const plainBytes = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: decodeBase64(bundle.iv) }, key, decodeBase64(bundle.ciphertext));
    return new TextDecoder().decode(plainBytes);
  };
})();
