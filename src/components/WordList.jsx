// =============================================================
// 単語の一覧表示
// 各行に「編集」「削除」ボタンを表示します。
// =============================================================

export default function WordList({ words, onEdit, onDelete }) {
  if (words.length === 0) {
    return <p className="empty">まだ単語がありません。上のフォームから追加してください。</p>;
  }

  return (
    <ul className="word-list">
      {words.map((word) => (
        <li key={word.id} className="word-item">
          <div className="word-text">
            <strong>{word.term}</strong>
            <span>{word.meaning}</span>
            {word.memo && <small>{word.memo}</small>}
          </div>
          <div className="word-actions">
            <button className="secondary" onClick={() => onEdit(word)}>編集</button>
            <button
              className="danger"
              onClick={() => {
                if (window.confirm(`「${word.term}」を削除しますか？`)) onDelete(word.id);
              }}
            >
              削除
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
