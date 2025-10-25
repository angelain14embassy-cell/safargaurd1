'use server';

/**
 * @fileOverview Analyzes SOS incident data to prioritize incidents and flag potential false alarms.
 *
 * - analyzeSOSIncidentData - A function that analyzes SOS incident data.
 * - AnalyzeSOSIncidentDataInput - The input type for the analyzeSOSIncidentData function.
 * - AnalyzeSOSIncidentDataOutput - The return type for the analyzeSOSIncidentData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { findNearbyPoliceStation } from '../tools/find-nearby-places';
import type { EmergencyContact } from '@/lib/data';

const EmergencyContactSchema = z.object({
  id: z.string(),
  name: z.string(),
  relationship: z.string(),
  phone: z.string(),
});

const AnalyzeSOSIncidentDataInputSchema = z.object({
  userId: z.string().describe('The unique ID of the user who triggered the SOS.'),
  latitude: z.number().describe('The latitude of the SOS incident.'),
  longitude: z.number().describe('The longitude of the SOS incident.'),
  timestamp: z.string().describe('The timestamp of when the SOS was triggered (ISO format).'),
  userHistory: z.string().describe("A summary of the user's past SOS incidents, if any."),
  emergencyContacts: z.array(EmergencyContactSchema).describe("A list of the user's emergency contacts."),
});
export type AnalyzeSOSIncidentDataInput = z.infer<
  typeof AnalyzeSOSIncidentDataInputSchema
>;

const ResponsiveTeamSchema = z.object({
    name: z.string().describe('The name of the responsive team (e.g., police station).'),
    address: z.string().describe('The address of the responsive team.'),
    contact: z.string().describe('The contact phone number for the responsive team.'),
});

const AnalyzeSOSIncidentDataOutputSchema = z.object({
  priority: z
    .enum(['high', 'medium', 'low'])
    .describe('The priority level of the SOS incident.'),
  isPotentialFalseAlarm: z
    .boolean()
    .describe('Whether the incident is likely a false alarm.'),
  recommendation:
    z.string().describe('A recommendation on whether the alert warrants immediate escalation, and if an SMS should be sent to the contacts.'),
  reasoning: z
    .string()
    .describe("The AI's reasoning behind the priority and false alarm assessment."),
  responsiveTeam: ResponsiveTeamSchema.describe('The details of the nearest responsible emergency response team.'),
});
export type AnalyzeSOSIncidentDataOutput = z.infer<
  typeof AnalyzeSOSIncidentDataOutputSchema
>;

export async function analyzeSOSIncidentData(
  input: AnalyzeSOSIncidentDataInput
): Promise<AnalyzeSOSIncidentDataOutput> {
  return analyzeSOSIncidentDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSOSIncidentDataPrompt',
  input: {schema: AnalyzeSOSIncidentDataInputSchema},
  output: {schema: AnalyzeSOSIncidentDataOutputSchema},
  tools: [findNearbyPoliceStation],
  prompt: `You are an AI assistant that analyzes SOS incident data to help prioritize responses.

  Analyze the following SOS incident data:
  - User ID: {{{userId}}}
  - Location: Latitude {{{latitude}}}, Longitude {{{longitude}}}
  - Timestamp: {{{timestamp}}}
  - User History: {{{userHistory}}}
  - Emergency Contacts:
    {{#each emergencyContacts}}
    - Name: {{this.name}}, Relationship: {{this.relationship}}, Phone: {{this.phone}}
    {{/each}}

  Your primary task is to use the provided tools to find the nearest police station to the incident's coordinates.
  You MUST call the 'findNearbyPoliceStation' tool with the provided latitude and longitude.
  Populate the 'responsiveTeam' field in the output with the exact details returned by the tool.

  After finding the responsive team, determine the priority (high, medium, or low) of the incident,
  whether it is a potential false alarm, and a recommendation on whether the alert
  warrants immediate escalation and if an SMS should be sent to the emergency contacts.
  
  Provide a brief explanation of your reasoning for the priority and false alarm assessment.`,
});

const analyzeSOSIncidentDataFlow = ai.defineFlow(
  {
    name: 'analyzeSOSIncidentDataFlow',
    inputSchema: AnalyzeSOSIncidentDataInputSchema,
    outputSchema: AnalyzeSOSIncidentDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
