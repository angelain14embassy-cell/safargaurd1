// src/lib/firebase-admin-init.ts
import admin from 'firebase-admin';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

// This function ensures Firebase Admin is initialized only once.
function initializeFirebaseAdmin() {
  if (!admin.apps.length) {
    const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_JSON;
    if (!serviceAccountString) {
      // Log a more helpful error message
      console.error('Firebase Admin SDK Error: FIREBASE_SERVICE_ACCOUNT_KEY_JSON environment variable is not set or is empty.');
      console.error('Please ensure the .env file exists and the variable is correctly set in your deployment environment.');
      throw new Error('Firebase Admin SDK initialization failed.');
    }
    try {
      const serviceAccount = JSON.parse(serviceAccountString);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
      });
    } catch (error) {
      console.error('Firebase admin initialization error:', error);
      throw new Error('Failed to initialize Firebase Admin SDK. The service account key might be malformed.');
    }
  }
  return admin;
}

export { initializeFirebaseAdmin };
