// =============================================================
// 保存先の切り替え口
// 画面側はこのファイルの createWordStore() だけを使います。
// =============================================================
import { STORAGE_MODE } from "../config";
import { createLocalWordStore } from "./localWordStore";

/**
 * @param {string|null} uid ログイン中のユーザーID（local モードでは不要）
 */
export async function createWordStore(uid) {
  if (STORAGE_MODE === "firestore") {
    // Firebase は使うときだけ読み込む（local モードを軽く保つため）
    const { createFirestoreWordStore } = await import("./firestoreWordStore");
    return createFirestoreWordStore(uid);
  }
  return createLocalWordStore();
}
