// jest-dom adds custom matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// 新しい Node.js は独自の localStorage を持ち、jsdom のものを隠すことがある。
// テストでは必ず jsdom（ブラウザ相当）の localStorage を使う。
Object.defineProperty(globalThis, 'localStorage', {
  value: globalThis.jsdom.window.localStorage,
  configurable: true,
});
