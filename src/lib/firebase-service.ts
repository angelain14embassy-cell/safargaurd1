'use server';

import admin from './firebase-admin';

const db = admin.database();
const incidentsRef = db.ref('incidents');

export async function saveIncident(incidentData: any) {
  const newIncidentRef = incidentsRef.push();
  await newIncidentRef.set(incidentData);
  return newIncidentRef.key;
}

export async function getRecentIncidents(limit: number) {
  const snapshot = await incidentsRef.orderByChild('timestamp').limitToLast(limit).once('value');
  
  if (snapshot.exists()) {
    const data = snapshot.val();
    // Firebase returns an object, so we convert it to an array
    return Object.keys(data)
      .map((key) => ({ id: key, ...data[key] }))
      // Sort descending by timestamp
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
  return [];
}

export async function getIncidentsByUser(userId: string): Promise<any[]> {
    const snapshot = await incidentsRef.orderByChild('userId').equalTo(userId).limitToLast(5).once('value');
    
    if (snapshot.exists()) {
        const data = snapshot.val();
        return Object.values(data);
    }
    return [];
}
