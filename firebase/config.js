// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEekqJbQKHGF1Q06Ba9ZmcjJ1t80WxnCY",
  authDomain: "worddeck-3c6e7.firebaseapp.com",
  projectId: "worddeck-3c6e7",
  storageBucket: "worddeck-3c6e7.firebasestorage.app",
  messagingSenderId: "1085319265324",
  appId: "1:1085319265324:web:3027e5d59c34687312e589",
  measurementId: "G-RFSJ0LTLVD",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
