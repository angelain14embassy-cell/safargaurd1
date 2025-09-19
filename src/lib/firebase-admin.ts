'use server';

import admin from 'firebase-admin';

// In a real app, these credentials would be stored securely (e.g., in environment variables or Google Secret Manager)
// For this demo, we use placeholder values.
const serviceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID || 'safargaurd-demo',
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL || 'firebase-adminsdk-xxxxx@safargaurd-demo.iam.gserviceaccount.com',
  privateKey: (process.env.FIREBASE_PRIVATE_KEY || '').replace(/\\n/g, '\n'),
};

const databaseURL = process.env.FIREBASE_DATABASE_URL || 'https://safargaurd-demo-default-rtdb.firebaseio.com';

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL,
    });
  } catch (error: any) {
    console.error('Firebase admin initialization error', error.stack);
  }
}

export default admin;
