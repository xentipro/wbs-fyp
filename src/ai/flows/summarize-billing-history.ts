'use server';
/**
 * @fileOverview Summarizes a user's billing history to provide insights into water consumption trends and costs.
 *
 * - summarizeBillingHistory - A function that summarizes the billing history.
 * - SummarizeBillingHistoryInput - The input type for the summarizeBillingHistory function.
 * - SummarizeBillingHistoryOutput - The return type for the summarizeBillingHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeBillingHistoryInputSchema = z.object({
  billingHistory: z.string().describe('A string containing the billing history data.'),
  userId: z.string().describe('The ID of the user whose billing history is being summarized.'),
});
export type SummarizeBillingHistoryInput = z.infer<typeof SummarizeBillingHistoryInputSchema>;

const SummarizeBillingHistoryOutputSchema = z.object({
  summary: z.string().describe('A summary of the user billing history.'),
});
export type SummarizeBillingHistoryOutput = z.infer<typeof SummarizeBillingHistoryOutputSchema>;

export async function summarizeBillingHistory(input: SummarizeBillingHistoryInput): Promise<SummarizeBillingHistoryOutput> {
  return summarizeBillingHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeBillingHistoryPrompt',
  input: {schema: SummarizeBillingHistoryInputSchema},
  output: {schema: SummarizeBillingHistoryOutputSchema},
  prompt: `You are an AI assistant that summarizes water billing history for users.

  Summarize the following billing history for user ID {{{userId}}}. The billing history is provided as a string:
  \"{{{billingHistory}}}\".

  Focus on providing insights into usage trends, costs, and any significant anomalies.
  Keep the summary concise and easy to understand.
  `,
});

const summarizeBillingHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeBillingHistoryFlow',
    inputSchema: SummarizeBillingHistoryInputSchema,
    outputSchema: SummarizeBillingHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
