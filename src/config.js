// =============================================================
// アプリ全体の設定
// ここを書き換えるだけで、データの保存先などを切り替えられます。
// =============================================================

/**
 * 単語データの保存先
 *  - "local"     : ブラウザの localStorage に保存（ログイン不要・すぐ動く）
 *  - "firestore" : Firebase Firestore に保存（Googleログインが必要）
 *
 * "firestore" にする前に、Firebaseコンソールで以下を有効にしてください。
 *   1. Authentication → Google ログイン
 *   2. Firestore Database
 */
export const STORAGE_MODE = "local";

/** アプリ名（ヘッダーに表示） */
export const APP_NAME = "WordDeck";
