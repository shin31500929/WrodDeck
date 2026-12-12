// =============================================================
// 学習ページ（フラッシュカード）
// 「前へ」「次へ」「シャッフル」で単語を順番にめくります。
// ★ アレンジ例: 「覚えた / まだ」ボタンを追加して word に記録する など
// =============================================================
import { useEffect, useState } from "react";
import Flashcard from "../components/Flashcard";

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function StudyPage({ words }) {
  const [deck, setDeck] = useState(words); // 出題する順番
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // 単語リストが変わったらデッキを作り直す
  useEffect(() => {
    setDeck(words);
    setIndex(0);
    setFlipped(false);
  }, [words]);

  if (deck.length === 0) {
    return <p className="empty">単語がありません。「単語一覧」から追加してください。</p>;
  }

  const go = (step) => {
    setIndex((i) => (i + step + deck.length) % deck.length);
    setFlipped(false);
  };

  return (
    <section className="study">
      <p className="progress">
        {index + 1} / {deck.length}
      </p>
      <Flashcard word={deck[index]} flipped={flipped} onFlip={() => setFlipped(!flipped)} />
      <div className="study-actions">
        <button className="secondary" onClick={() => go(-1)}>前へ</button>
        <button
          className="secondary"
          onClick={() => {
            setDeck(shuffle(deck));
            setIndex(0);
            setFlipped(false);
          }}
        >
          シャッフル
        </button>
        <button onClick={() => go(1)}>次へ</button>
      </div>
    </section>
  );
}
