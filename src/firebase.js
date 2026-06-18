import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDwt48xjqRvFZm_iPr4dg0134EXv_P0TSM",
  authDomain: "log-in-with-firebase-f040b.firebaseapp.com",
  projectId: "log-in-with-firebase-f040b",
  storageBucket: "log-in-with-firebase-f040b.firebasestorage.app",
  messagingSenderId: "693900219166",
  appId: "1:693900219166:web:6752971d3be11513a4ef0f",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };