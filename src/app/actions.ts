'use server';

import { analyzeSOSIncidentData, AnalyzeSOSIncidentDataInput } from '@/ai/flows/analyze-sos-incident-data';
import { getLocalNews, GetLocalNewsInput } from '@/ai/flows/get-local-news-flow';
import { getPlaceHistory, GetPlaceHistoryInput } from '@/ai/flows/get-place-history-flow';
import { emergencyContacts } from '@/lib/data';
import { getIncidentsByUser, saveIncident, getRecentIncidents } from '@/lib/firebase-service';
import { revalidatePath } from 'next/cache';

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
    
    const userIncidents = await getIncidentsByUser(userId);
    let userHistory = "No past incidents.";
    if (userIncidents.length > 0) {
        const historySummary = userIncidents.map((incident: any) => 
            `Incident at ${new Date(incident.timestamp).toLocaleString()} - Priority: ${incident.priority || 'N/A'}`
        ).join('\n');
        userHistory = `Recent incidents:\n${historySummary}`;
    }

    const incidentData: AnalyzeSOSIncidentDataInput = {
      userId,
      latitude,
      longitude,
      timestamp: new Date().toISOString(),
      userHistory,
      emergencyContacts: emergencyContacts, // Add emergency contacts to the data
    };
    
    // Call AI to analyze data
    const analysis = await analyzeSOSIncidentData(incidentData);

    // Save to Firebase Realtime Database
    const incidentId = await saveIncident({
      ...incidentData,
      ...analysis,
    });

    revalidatePath('/dashboard');

    return { success: true, message: "SOS signal sent and analyzed.", incidentId: incidentId };

  } catch (error) {
    console.error("SOS Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, message: `Failed to send SOS. ${errorMessage}` };
  }
}

export async function getIncidents() {
  try {
    const incidents = await getRecentIncidents(50);
    return { success: true, incidents };
  } catch (error) {
    console.error("Fetch Incidents Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, message: `Failed to fetch incidents. ${errorMessage}` };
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
