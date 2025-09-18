'use server';

/**
 * @fileOverview Fetches local news based on geographic coordinates.
 *
 * - getLocalNews - A function that fetches local news.
 * - GetLocalNewsInput - The input type for the getLocalNews function.
 * - GetLocalNewsOutput - The return type for the getLocalNews function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import * as feedparser from 'feedparser-promised';

const GetLocalNewsInputSchema = z.object({
  latitude: z.number().describe('The latitude for the news search.'),
  longitude: z.number().describe('The longitude for the news search.'),
});
export type GetLocalNewsInput = z.infer<typeof GetLocalNewsInputSchema>;

const NewsHeadlineSchema = z.object({
    title: z.string().describe('The headline of the news article.'),
    link: z.string().describe('The direct URL to the news article.'),
    source: z.string().describe('The source or publisher of the news article.'),
});

const GetLocalNewsOutputSchema = z.object({
  location: z.string().describe('The location (e.g., "city, country") identified from the coordinates.'),
  headlines: z.array(NewsHeadlineSchema).describe('A list of top news headlines for the identified location.'),
});
export type GetLocalNewsOutput = z.infer<typeof GetLocalNewsOutputSchema>;


export async function getLocalNews(input: GetLocalNewsInput): Promise<GetLocalNewsOutput> {
  return getLocalNewsFlow(input);
}

const identifyLocationPrompt = ai.definePrompt({
    name: 'identifyLocationPrompt',
    input: { schema: GetLocalNewsInputSchema },
    output: { schema: z.object({
        city: z.string().describe("The city for the given coordinates."),
        country: z.string().describe("The country for the given coordinates."),
    })},
    system: "You are a helpful geography expert. Your task is to identify the precise city and country for a given set of latitude and longitude coordinates.",
    prompt: `Based on the latitude {{{latitude}}} and longitude {{{longitude}}}, identify the city and country. Be as specific and accurate as possible.`,
});


const getLocalNewsFlow = ai.defineFlow(
  {
    name: 'getLocalNewsFlow',
    inputSchema: GetLocalNewsInputSchema,
    outputSchema: GetLocalNewsOutputSchema,
  },
  async (input) => {
    const { output: locationOutput } = await identifyLocationPrompt(input);
    if (!locationOutput) {
        throw new Error("Could not identify location from coordinates.");
    }

    const { city, country } = locationOutput;
    const locationString = `${city}, ${country}`;
    const searchQuery = `news in ${city}`;
    const rss_url = `https://news.google.com/rss/search?q=${searchQuery.replace(' ', '%20')}&hl=en-IN&gl=IN&ceid=IN:en`;

    try {
        const articles = await feedparser.parse(rss_url, {
            addmeta: false,
        });

        const headlines = articles.slice(0, 5).map((entry: any) => ({
            title: entry.title,
            link: entry.link,
            source: entry.source.title,
        }));

        return {
            location: locationString,
            headlines,
        };
    } catch (e) {
        console.error("Failed to parse RSS feed:", e);
        throw new Error("Could not fetch or parse news feed.");
    }
  }
);
