// =============================================================
// フラッシュカード1枚分
// クリックで表（単語）と裏（意味）を切り替えます。
// =============================================================

export default function Flashcard({ word, flipped, onFlip }) {
  return (
    <button className={`flashcard ${flipped ? "flipped" : ""}`} onClick={onFlip}>
      {flipped ? (
        <>
          <span className="card-main">{word.meaning}</span>
          {word.memo && <span className="card-sub">{word.memo}</span>}
        </>
      ) : (
        <span className="card-main">{word.term}</span>
      )}
      <span className="card-hint">クリックで{flipped ? "単語" : "意味"}を表示</span>
    </button>
  );
}
