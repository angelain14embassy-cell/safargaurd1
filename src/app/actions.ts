'use server';

import { analyzeSOSIncidentData, AnalyzeSOSIncidentDataInput } from '@/ai/flows/analyze-sos-incident-data';
import { getLocalNews } from '@/ai/flows/get-local-news-flow';
import { emergencyContacts } from '@/lib/data';
import { getIncidents as getIncidentsFromDB, saveIncident } from '@/lib/firebase-service';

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
    
    // In a real app, user history and contacts would be fetched for the specific user.
    // For this demo, we'll use static data.
    const allIncidents = await getIncidentsFromDB();
    const userHistoryIncidents = allIncidents.filter(inc => inc.userId === userId).slice(0, 5);
    
    let userHistory = "No past incidents.";
    if (userHistoryIncidents.length > 0) {
        const historySummary = userHistoryIncidents.map((incident: any) => 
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
      emergencyContacts,
    };
    
    // Call AI to analyze data
    const analysis = await analyzeSOSIncidentData(incidentData);

    // Save to Firebase Realtime Database
    const result = await saveIncident({
      ...incidentData,
      ...analysis,
    });

    if (!result.success) {
        throw new Error(result.message);
    }

    return { success: true, message: "SOS signal sent and analyzed.", incidentId: result.incidentId };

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

export async function getIncidents() {
    return await getIncidentsFromDB();
}