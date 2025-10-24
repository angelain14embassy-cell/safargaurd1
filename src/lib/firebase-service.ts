'use server';

import { revalidatePath } from 'next/cache';
import admin from './firebase-admin';

// This function ensures Firebase Admin is initialized only once.
function initializeFirebaseAdmin() {
  if (!admin.apps.length) {
    const serviceAccountString = process.env.FIREBASE_SERVICE_ACCOUNT_KEY_JSON;
    if (!serviceAccountString) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_KEY_JSON environment variable is not set or is empty.');
    }
    try {
      const serviceAccount = JSON.parse(serviceAccountString);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: "https://safargaurd-demo-default-rtdb.firebaseio.com",
      });
    } catch (error) {
      console.error('Firebase admin initialization error:', error);
      throw new Error('Failed to initialize Firebase Admin SDK.');
    }
  }
  return admin;
}

export async function getIncidents() {
  try {
    const adminApp = initializeFirebaseAdmin();
    const db = adminApp.database();
    const ref = db.ref('incidents');
    const snapshot = await ref.orderByChild('timestamp').limitToLast(50).get();
    if (snapshot.exists()) {
      const data = snapshot.val();
      const incidentsList = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      return incidentsList;
    }
    return [];
  } catch (error) {
    console.error('Error fetching incidents:', error);
    return [];
  }
}

export async function saveIncident(incidentData: any) {
  try {
    const adminApp = initializeFirebaseAdmin();
    const db = adminApp.database();
    const ref = db.ref('incidents');
    const newIncidentRef = ref.push();
    await newIncidentRef.set(incidentData);
    revalidatePath('/dashboard');
    return { success: true, incidentId: newIncidentRef.key };
  } catch (error) {
    console.error('Error saving incident:', error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred"
    return { success: false, message: `Failed to save incident: ${errorMessage}` };
  }
}
