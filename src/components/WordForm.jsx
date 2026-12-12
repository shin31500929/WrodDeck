// =============================================================
// 単語の追加・編集フォーム
//  - initialWord を渡すと「編集」、渡さないと「追加」として動く
//  - 項目を増やしたいときは EMPTY_WORD と入力欄を追加する
// =============================================================
import { useEffect, useState } from "react";

const EMPTY_WORD = { term: "", meaning: "", memo: "" };

export default function WordForm({ initialWord, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_WORD);

  // 編集対象が変わったらフォームに反映
  useEffect(() => {
    setForm(initialWord ? { ...EMPTY_WORD, ...initialWord } : EMPTY_WORD);
  }, [initialWord]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.term.trim() || !form.meaning.trim()) return;
    onSubmit({
      term: form.term.trim(),
      meaning: form.meaning.trim(),
      memo: form.memo.trim(),
    });
    if (!initialWord) setForm(EMPTY_WORD); // 追加後は空に戻す
  };

  return (
    <form className="word-form" onSubmit={handleSubmit}>
      <input name="term" placeholder="単語（例: apple）" value={form.term} onChange={handleChange} />
      <input name="meaning" placeholder="意味（例: りんご）" value={form.meaning} onChange={handleChange} />
      <input name="memo" placeholder="メモ（任意）" value={form.memo} onChange={handleChange} />
      <div className="form-actions">
        <button type="submit">{initialWord ? "更新" : "追加"}</button>
        {initialWord && (
          <button type="button" className="secondary" onClick={onCancel}>
            キャンセル
          </button>
        )}
      </div>
    </form>
  );
}
