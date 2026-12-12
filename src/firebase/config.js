// =============================================================
// Firebase の初期化
// STORAGE_MODE が "firestore" のときだけ読み込まれます。
// =============================================================
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebaseコンソール（プロジェクトの設定 → マイアプリ）からコピーした値
const firebaseConfig = {
  apiKey: "AIzaSyCEekqJbQKHGF1Q06Ba9ZmcjJ1t80WxnCY",
  authDomain: "worddeck-3c6e7.firebaseapp.com",
  projectId: "worddeck-3c6e7",
  storageBucket: "worddeck-3c6e7.firebasestorage.app",
  messagingSenderId: "1085319265324",
  appId: "1:1085319265324:web:3027e5d59c34687312e589",
  measurementId: "G-RFSJ0LTLVD",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
