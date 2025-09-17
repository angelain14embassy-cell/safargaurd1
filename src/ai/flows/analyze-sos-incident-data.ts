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

const AnalyzeSOSIncidentDataInputSchema = z.object({
  userId: z.string().describe('The unique ID of the user who triggered the SOS.'),
  latitude: z.number().describe('The latitude of the SOS incident.'),
  longitude: z.number().describe('The longitude of the SOS incident.'),
  timestamp: z.string().describe('The timestamp of when the SOS was triggered (ISO format).'),
  userHistory: z.string().describe('A summary of the user\'s past SOS incidents, if any.'),
});
export type AnalyzeSOSIncidentDataInput = z.infer<
  typeof AnalyzeSOSIncidentDataInputSchema
>;

const AnalyzeSOSIncidentDataOutputSchema = z.object({
  priority: z
    .enum(['high', 'medium', 'low'])
    .describe('The priority level of the SOS incident.'),
  isPotentialFalseAlarm: z
    .boolean()
    .describe('Whether the incident is likely a false alarm.'),
  recommendation:
    z.string().describe('A recommendation on whether the alert warrants immediate escalation.'),
  reasoning: z
    .string()
    .describe('The AI\'s reasoning behind the priority and false alarm assessment.'),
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
  prompt: `You are an AI assistant that analyzes SOS incident data to help prioritize responses.

  Analyze the following SOS incident data:
  - User ID: {{{userId}}}
  - Location: Latitude {{{latitude}}}, Longitude {{{longitude}}}
  - Timestamp: {{{timestamp}}}
  - User History: {{{userHistory}}}

  Based on this data, determine the priority (high, medium, or low) of the incident,
  whether it is a potential false alarm, and a recommendation on whether the alert
  warrants immediate escalation. Provide a brief explanation of your reasoning.

  Format your response as a JSON object with the following keys:
  - priority (string): The priority level of the SOS incident (high, medium, or low).
  - isPotentialFalseAlarm (boolean): Whether the incident is likely a false alarm.
  - recommendation (string): A recommendation on whether the alert warrants immediate escalation.
  - reasoning (string): The AI's reasoning behind the priority and false alarm assessment.

  Make sure the returned JSON satisfies the schema descriptions.`,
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
