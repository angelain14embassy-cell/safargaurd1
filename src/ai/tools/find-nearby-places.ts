
'use server';

/**
 * @fileOverview Tools for finding nearby points of interest.
 * 
 * - findNearbyPoliceStation: A tool to find the nearest police station to a given location.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

export const findNearbyPoliceStation = ai.defineTool(
  {
    name: 'findNearbyPoliceStation',
    description: 'Finds the nearest police station to the given geographic coordinates.',
    inputSchema: z.object({
      latitude: z.number(),
      longitude: z.number(),
    }),
    outputSchema: z.object({
      name: z.string().describe('The name of the police station.'),
      address: z.string().describe('The address of the police station.'),
      contact: z.string().describe('The contact phone number for the police station.'),
    }),
  },
  async ({ latitude, longitude }) => {
    // In a real application, this would use a service like Google Maps Platform API.
    // For this demo, we will return mock data.
    console.log(`Searching for police station near ${latitude}, ${longitude}`);
    return {
      name: 'Delhi Cantonment Police Station',
      address: 'Pinto Park, Delhi Cantt, New Delhi, Delhi 110010',
      contact: '011-25694444',
    };
  }
);
