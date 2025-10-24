'use server';

import { analyzeSOSIncidentData, AnalyzeSOSIncidentDataInput } from '@/ai/flows/analyze-sos-incident-data';
import { getLocalNews, GetLocalNewsInput } from '@/ai/flows/get-local-news-flow';
import { getPlaceHistory, GetPlaceHistoryInput } from '@/ai/flows/get-place-history-flow';
import { database } from '@/lib/firebase';
import { ref, push, set, get, query, orderByChild, equalTo, limitToLast } from 'firebase/database';
import { revalidatePath } from 'next/cache';
import { emergencyContacts } from '@/lib/data';

export async function triggerSOS(data: {
  userId: string;
  latitude: number;
  longitude: number;
}) {
  try {
    const { userId, latitude, longitude } = data;
    if (!userId || latitude === null || longitude === null) {
      throw new Error("User ID and location are required.");
    }
    
    // Get user history (simplified for now)
    const incidentsRef = ref(database, 'incidents');
    const userHistoryQuery = query(
      incidentsRef,
      orderByChild('userId'),
      equalTo(userId),
      limitToLast(5)
    );
    const snapshot = await get(userHistoryQuery);
    let userHistory = "No past incidents.";
    if (snapshot.exists()) {
        const incidents = snapshot.val();
        const historySummary = Object.values(incidents).map((incident: any) => 
            `Incident at ${new Date(incident.timestamp).toLocaleString()} - Priority: ${incident.priority || 'N/A'}`
        ).join('\n');
        userHistory = `Recent incidents:\n${historySummary}`;
    }

    const incidentDataForAI: AnalyzeSOSIncidentDataInput = {
      userId,
      latitude,
      longitude,
      timestamp: new Date().toISOString(),
      userHistory,
      emergencyContacts: emergencyContacts,
    };
    
    // Call AI to analyze data
    const analysis = await analyzeSOSIncidentData(incidentDataForAI);

    // Save to Firebase Realtime Database
    const newIncidentRef = push(incidentsRef);
    await set(newIncidentRef, {
      userId,
      latitude,
      longitude,
      timestamp: incidentDataForAI.timestamp,
      emergencyContacts: emergencyContacts,
      ...analysis,
    });

    revalidatePath('/dashboard');

    return { success: true, message: "SOS signal sent and analyzed.", incidentId: newIncidentRef.key };

  } catch (error) {
    console.error("SOS Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, message: `Failed to send SOS. ${errorMessage}` };
  }
}

export async function fetchLocalNews(data: { latitude: number; longitude: number; }) {
    try {
        const news = await getLocalNews(data);
        return { success: true, news };
    } catch (error) {
        console.error("News Fetching Error:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, message: `Failed to fetch news. ${errorMessage}` };
    }
}

export async function fetchPlaceHistory(data: GetPlaceHistoryInput) {
    try {
        const history = await getPlaceHistory(data);
        return { success: true, history };
    } catch (error) {
        console.error("History Fetching Error:", error);
        const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
        return { success: false, message: `Failed to fetch history. ${errorMessage}` };
    }
}
