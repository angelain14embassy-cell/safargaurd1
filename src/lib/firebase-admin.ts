import admin from 'firebase-admin';

// In a production environment like Vercel, the service account key
// should be stored as an environment variable.
const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_JSON;

if (!admin.apps.length) {
  try {
    if (!serviceAccountString) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY_JSON environment variable is not set.');
    }
    
    const serviceAccount = JSON.parse(serviceAccountString);

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

export default admin;
