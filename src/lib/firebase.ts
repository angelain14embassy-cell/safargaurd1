import { initializeApp, getApp, getApps } from "firebase/app";

// This file is for CLIENT-SIDE Firebase SDK initialization.
// For server-side, see firebase-admin.ts

const firebaseConfig = {
  apiKey: "AIzaSyB-...",
  authDomain: "safargaurd-demo.firebaseapp.com",
  databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
  projectId: "safargaurd-demo",
  storageBucket: "safargaurd-demo.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
