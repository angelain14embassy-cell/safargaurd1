'use server';

import { revalidatePath } from 'next/cache';
import { initializeFirebaseAdmin } from './firebase-admin';

export async function getIncidents() {
  try {
    const admin = initializeFirebaseAdmin();
    const db = admin.database();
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
    // In a real app, you might want to throw the error or handle it differently
    return [];
  }
}

export async function saveIncident(incidentData: any) {
  try {
    const admin = initializeFirebaseAdmin();
    const db = admin.database();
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
