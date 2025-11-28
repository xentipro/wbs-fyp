'use server';
/**
 * @fileOverview Detects anomalous water usage based on historical data.
 *
 * - detectAnomalousWaterUsage - A function that detects unusual water consumption patterns.
 * - DetectAnomalousWaterUsageInput - The input type for the detectAnomalousWaterUsage function.
 * - DetectAnomalousWaterUsageOutput - The return type for the detectAnomalousWaterUsage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectAnomalousWaterUsageInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  currentReading: z.number().describe('The current water meter reading.'),
  historicalReadings: z.array(z.number()).describe('An array of historical water meter readings for the user.'),
});
export type DetectAnomalousWaterUsageInput = z.infer<typeof DetectAnomalousWaterUsageInputSchema>;

const DetectAnomalousWaterUsageOutputSchema = z.object({
  isAnomalous: z.boolean().describe('Whether the current water usage is anomalous.'),
  explanation: z.string().describe('Explanation of why the usage is considered anomalous or not.'),
});
export type DetectAnomalousWaterUsageOutput = z.infer<typeof DetectAnomalousWaterUsageOutputSchema>;

export async function detectAnomalousWaterUsage(input: DetectAnomalousWaterUsageInput): Promise<DetectAnomalousWaterUsageOutput> {
  return detectAnomalousWaterUsageFlow(input);
}

const detectAnomalousWaterUsagePrompt = ai.definePrompt({
  name: 'detectAnomalousWaterUsagePrompt',
  input: {schema: DetectAnomalousWaterUsageInputSchema},
  output: {schema: DetectAnomalousWaterUsageOutputSchema},
  prompt: `You are an expert water usage analyst. Your task is to analyze a user's current water meter reading compared to their historical readings and determine if the current usage is anomalous.

  User ID: {{{userId}}}
  Current Reading: {{{currentReading}}}
  Historical Readings: {{{historicalReadings}}}

  Consider the following factors:
  - Significant increase compared to the average of historical readings.
  - Usage patterns (e.g., higher usage during certain seasons).
  - Any sudden spikes in usage.

  Based on your analysis, determine if the current water usage is anomalous and provide a brief explanation.
  Set the isAnomalous field to true if the usage is considered anomalous, and false otherwise.
  `,
});

const detectAnomalousWaterUsageFlow = ai.defineFlow(
  {
    name: 'detectAnomalousWaterUsageFlow',
    inputSchema: DetectAnomalousWaterUsageInputSchema,
    outputSchema: DetectAnomalousWaterUsageOutputSchema,
  },
  async input => {
    const {output} = await detectAnomalousWaterUsagePrompt(input);
    return output!;
  }
);
