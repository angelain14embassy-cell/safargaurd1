
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-sos-incident-data.ts';
import '@/ai/flows/get-local-news-flow.ts';
import '@/ai/flows/get-place-history-flow.ts';
import '@/ai/tools/find-nearby-places.ts';
