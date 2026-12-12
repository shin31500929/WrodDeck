// =============================================================
// localStorage 版の単語ストア
// ブラウザ内に JSON として保存します（ログイン不要）。
// =============================================================

const STORAGE_KEY = "worddeck.words";

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

function save(words) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
}

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

/**
 * どのストアも同じ形（list / add / update / remove）を持ちます。
 * 保存先を増やしたいときは、この形に合わせたファイルを作ってください。
 */
export function createLocalWordStore() {
  return {
    async list() {
      return load();
    },
    async add(fields) {
      const word = { id: newId(), createdAt: Date.now(), ...fields };
      save([...load(), word]);
      return word;
    },
    async update(id, fields) {
      save(load().map((w) => (w.id === id ? { ...w, ...fields } : w)));
    },
    async remove(id) {
      save(load().filter((w) => w.id !== id));
    },
  };
}
