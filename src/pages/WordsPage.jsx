// =============================================================
// 単語管理ページ（追加・編集・削除）
// =============================================================
import { useState } from "react";
import WordForm from "../components/WordForm";
import WordList from "../components/WordList";

export default function WordsPage({ words, addWord, updateWord, removeWord }) {
  const [editing, setEditing] = useState(null); // 編集中の単語（なければ null）

  const handleSubmit = async (fields) => {
    if (editing) {
      await updateWord(editing.id, fields);
      setEditing(null);
    } else {
      await addWord(fields);
    }
  };

  return (
    <section>
      <h2>{editing ? "単語を編集" : "単語を追加"}</h2>
      <WordForm initialWord={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />

      <h2>単語一覧（{words.length}語）</h2>
      <WordList words={words} onEdit={setEditing} onDelete={removeWord} />
    </section>
  );
}
