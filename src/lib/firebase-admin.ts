import admin from 'firebase-admin';
import serviceAccount from '../../serviceAccountKey.json';

if (!admin.apps.length) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount as any),
      databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
    });
  } catch (error) {
    console.error('Firebase admin initialization error', error);
  }
}

export default admin;
