# WordDeck（単語帳アプリ）

React（Vite）で作ったシンプルな単語帳アプリの枠組みです。
自分好みにアレンジしやすいよう、機能は最小限にしてあります。

## できること

- 単語の追加・編集・削除（単語 / 意味 / メモ）
- フラッシュカードで学習（クリックで表裏を切り替え、前へ・次へ・シャッフル）
- データの保存（初期設定はブラウザの localStorage。Firebase Firestore にも切り替え可）

## 起動方法

```bash
npm install
npm start      # http://localhost:3000 で起動
npm test       # テスト
npm run build  # 本番用ビルド（build/ に出力）
npm run preview # ビルド結果を確認
```

## フォルダ構成

```
src/
├── config.js              # ★ アプリ設定（保存先・アプリ名）
├── App.jsx                # 画面の切り替え・ログイン状態
├── App.css                # ★ 見た目（:root の色を変えると全体が変わる）
├── pages/
│   ├── WordsPage.jsx      # 単語一覧・追加・編集ページ
│   └── StudyPage.jsx      # 学習（フラッシュカード）ページ
├── components/
│   ├── WordForm.jsx       # 追加・編集フォーム
│   ├── WordList.jsx       # 一覧表示
│   └── Flashcard.jsx      # カード1枚
├── hooks/
│   ├── useWords.js        # 単語データの読み書き
│   └── useAuth.js         # ログイン（firestore モードのみ）
├── services/
│   ├── wordStore.js       # 保存先の切り替え口
│   ├── localWordStore.js  # localStorage 版
│   └── firestoreWordStore.js # Firestore 版
└── firebase/
    └── config.js          # Firebase の初期化
```

データの流れは `ページ → useWords → wordStore → (localStorage / Firestore)` です。
画面側は保存先を気にしなくてよいようになっています。

## Firebase（Firestore）に切り替える

1. Firebase コンソールで **Authentication → Google** と **Firestore Database** を有効にする
2. `src/config.js` の `STORAGE_MODE` を `"firestore"` に変更する
3. Firestore のルール例（自分のデータだけ読み書きできる）:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid}/words/{wordId} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

## アレンジのヒント

- **項目を増やす**（例: 例文・品詞）: `WordForm.jsx` の `EMPTY_WORD` と入力欄、`WordList.jsx` / `Flashcard.jsx` の表示を追加
- **画面を増やす**（例: テスト・統計）: `pages/` にファイルを作り、`App.jsx` の `PAGES` と分岐に追加
- **覚えた / まだ を記録**: `StudyPage.jsx` にボタンを置き、`updateWord(id, { learned: true })` を呼ぶ
- **デザイン変更**: `App.css` の `:root` の色から
