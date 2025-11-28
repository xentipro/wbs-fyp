import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-billing-history.ts';
import '@/ai/flows/detect-anomalous-water-usage.ts';