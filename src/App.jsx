// =============================================================
// アプリ本体
//  - ログイン状態の確認（firestore モードのみ）
//  - 画面の切り替え（単語一覧 / 学習）
// 画面を増やしたいときは PAGES に追加して、下の分岐に1行足すだけです。
// =============================================================
import { useState } from "react";
import "./App.css";
import { APP_NAME } from "./config";
import { useAuth } from "./hooks/useAuth";
import { useWords } from "./hooks/useWords";
import StudyPage from "./pages/StudyPage";
import WordsPage from "./pages/WordsPage";

const PAGES = [
  { key: "words", label: "単語一覧" },
  { key: "study", label: "学習" },
];

export default function App() {
  const { user, loading, needsLogin, signIn, signOut } = useAuth();

  if (loading) return <p className="center">読み込み中…</p>;

  if (!user) {
    return (
      <div className="center">
        <h1>{APP_NAME}</h1>
        <button onClick={signIn}>Googleでサインイン</button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>{APP_NAME}</h1>
        {needsLogin && (
          <div className="user">
            <span>{user.displayName}</span>
            <button className="secondary" onClick={signOut}>サインアウト</button>
          </div>
        )}
      </header>
      {/* key に uid を渡し、ユーザーが変わったら中身を作り直す */}
      <Main key={user.uid} uid={user.uid} />
    </div>
  );
}

function Main({ uid }) {
  const [page, setPage] = useState("words");
  const wordsApi = useWords(uid);

  return (
    <>
      <nav className="tabs">
        {PAGES.map((p) => (
          <button
            key={p.key}
            className={page === p.key ? "active" : "secondary"}
            onClick={() => setPage(p.key)}
          >
            {p.label}
          </button>
        ))}
      </nav>

      <main>
        {wordsApi.loading ? (
          <p>読み込み中…</p>
        ) : page === "words" ? (
          <WordsPage {...wordsApi} />
        ) : (
          <StudyPage words={wordsApi.words} />
        )}
      </main>
    </>
  );
}
