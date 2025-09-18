import { initializeApp, getApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

// In a real app, these would be in environment variables.
// For this scaffold, we're using dummy values.
const firebaseConfig = {
  apiKey: "AIzaSyB-...",
  authDomain: "safargaurd-demo.firebaseapp.com",
  databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
  projectId: "safargaurd-demo",
  storageBucket: "safargaurd-demo.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456",
};

// This pattern prevents Next.js from re-initializing the Firebase app on every hot-reload.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const database = getDatabase(app);

export { app, database };
