// =============================================================
// 単語リストを扱うカスタムフック
// 画面からは words / addWord / updateWord / removeWord を使うだけでOK。
// =============================================================
import { useCallback, useEffect, useState } from "react";
import { createWordStore } from "../services/wordStore";

export function useWords(uid = null) {
  const [store, setStore] = useState(null);
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);

  // 保存先を準備して、最初の一覧を読み込む
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const s = await createWordStore(uid);
      const list = await s.list();
      if (!cancelled) {
        setStore(s);
        setWords(list);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [uid]);

  const addWord = useCallback(
    async (fields) => {
      const word = await store.add(fields);
      setWords((prev) => [...prev, word]);
    },
    [store]
  );

  const updateWord = useCallback(
    async (id, fields) => {
      await store.update(id, fields);
      setWords((prev) => prev.map((w) => (w.id === id ? { ...w, ...fields } : w)));
    },
    [store]
  );

  const removeWord = useCallback(
    async (id) => {
      await store.remove(id);
      setWords((prev) => prev.filter((w) => w.id !== id));
    },
    [store]
  );

  return { words, loading, addWord, updateWord, removeWord };
}
