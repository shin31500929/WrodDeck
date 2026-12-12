// =============================================================
// ログイン状態を扱うカスタムフック
//  - local モード     : ログイン不要。常に「ローカルユーザー」として扱う
//  - firestore モード : Firebase Authentication（Googleログイン）を使う
// =============================================================
import { useEffect, useState } from "react";
import { STORAGE_MODE } from "../config";

const LOCAL_USER = { uid: "local", displayName: "ゲスト" };
const needsLogin = STORAGE_MODE === "firestore";

export function useAuth() {
  const [user, setUser] = useState(needsLogin ? null : LOCAL_USER);
  const [loading, setLoading] = useState(needsLogin);

  useEffect(() => {
    if (!needsLogin) return;
    let unsubscribe = () => {};
    (async () => {
      const { onAuthStateChanged } = await import("firebase/auth");
      const { auth } = await import("../firebase/config");
      unsubscribe = onAuthStateChanged(auth, (u) => {
        setUser(u);
        setLoading(false);
      });
    })();
    return () => unsubscribe();
  }, []);

  const signIn = async () => {
    const { signInWithPopup } = await import("firebase/auth");
    const { auth, googleProvider } = await import("../firebase/config");
    await signInWithPopup(auth, googleProvider);
  };

  const signOut = async () => {
    const { auth } = await import("../firebase/config");
    await auth.signOut();
  };

  return { user, loading, needsLogin, signIn, signOut };
}
