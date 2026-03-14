// src/firebase/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDpQ0yj3xeRKEEiVjkllYqslW60hxMqqvs",
  authDomain: "bug-tracker-56c36.firebaseapp.com",
  projectId: "bug-tracker-56c36",
  storageBucket: "bug-tracker-56c36.firebasestorage.app",
  messagingSenderId: "270934984303",
  appId: "1:270934984303:web:373e734b9d29780407af9a",
  measurementId: "G-HHR93WZ5JJ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);