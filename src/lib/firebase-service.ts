import { get, getDatabase, limitToLast, orderByChild, push, query, ref, set, equalTo } from "firebase/database";
import { getApp, getApps, initializeApp } from "firebase/app";

// Prevent re-initialization in a Next.js environment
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
const db = getDatabase(app);

export async function saveIncident(incidentData: any) {
  const incidentsRef = ref(db, 'incidents');
  const newIncidentRef = push(incidentsRef);
  await set(newIncidentRef, incidentData);
  return newIncidentRef.key;
}

export async function getRecentIncidents(limit: number) {
  const incidentsRef = ref(db, 'incidents');
  const recentIncidentsQuery = query(incidentsRef, orderByChild('timestamp'), limitToLast(limit));
  const snapshot = await get(recentIncidentsQuery);

  if (snapshot.exists()) {
    const data = snapshot.val();
    return Object.keys(data)
      .map((key) => ({ id: key, ...data[key] }))
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
  return [];
}


export async function getIncidentsByUser(userId: string) {
    const incidentsRef = ref(db, 'incidents');
    const userHistoryQuery = query(
      incidentsRef,
      orderByChild('userId'),
      equalTo(userId),
      limitToLast(5)
    );
    const snapshot = await get(userHistoryQuery);
    if (snapshot.exists()) {
        const incidents = snapshot.val();
        return Object.values(incidents);
    }
    return [];
}
