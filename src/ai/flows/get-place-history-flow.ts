'use server';

/**
 * @fileOverview This flow is currently not in use. Historical data is now statically stored.
 *
 * - getPlaceHistory - A function that fetches the history of a place.
 * - GetPlaceHistoryInput - The input type for the getPlaceHistory function.
 * - GetPlaceHistoryOutput - The return type for the getPlaceHistory function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GetPlaceHistoryInputSchema = z.object({
  placeName: z.string().describe('The name of the historical place.'),
});
export type GetPlaceHistoryInput = z.infer<typeof GetPlaceHistoryInputSchema>;

const GetPlaceHistoryOutputSchema = z.object({
  history: z
    .string()
    .describe('A detailed history of the requested historical place.'),
});
export type GetPlaceHistoryOutput = z.infer<
  typeof GetPlaceHistoryOutputSchema
>;

export async function getPlaceHistory(
  input: GetPlaceHistoryInput
): Promise<GetPlaceHistoryOutput> {
  return getPlaceHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getPlaceHistoryPrompt',
  input: { schema: GetPlaceHistoryInputSchema },
  output: { schema: GetPlaceHistoryOutputSchema },
  prompt: `You are a historian specializing in Indian history. Provide a detailed and engaging history of the following place: {{{placeName}}}. Focus on its origins, key events, architectural significance, and its role in the region's history.`,
});

const getPlaceHistoryFlow = ai.defineFlow(
  {
    name: 'getPlaceHistoryFlow',
    inputSchema: GetPlaceHistoryInputSchema,
    outputSchema: GetPlaceHistoryOutputSchema,
  },
  async (input) => {
    // This flow is not actively used; history is now static in data.ts
    // but we keep it functional to avoid build errors.
    const { output } = await prompt(input);
    return output!;
  }
);
