'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing motor vibration data
 * to identify anomalies and trends, providing textual insights into the motor's health.
 *
 * - getAiAnomalyInsights - A function that triggers the AI analysis of vibration data.
 * - AiAnomalyInsightsInput - The input type for the getAiAnomalyInsights function.
 * - AiAnomalyInsightsOutput - The return type for the getAiAnomalyInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAnomalyInsightsInputSchema = z.object({
  vibrationData: z.array(z.number().describe('A single RMS vibration data point for the Z-axis.')).length(50).describe('An array of 50 RMS vibration data points (Z-axis) representing a time series.'),
});
export type AiAnomalyInsightsInput = z.infer<typeof AiAnomalyInsightsInputSchema>;

const AiAnomalyInsightsOutputSchema = z.object({
  insights: z.string().describe('Textual insights and a summary of potential anomalies or trends observed in the vibration data, detailing the motor\'s health.'),
});
export type AiAnomalyInsightsOutput = z.infer<typeof AiAnomalyInsightsOutputSchema>;

export async function getAiAnomalyInsights(input: AiAnomalyInsightsInput): Promise<AiAnomalyInsightsOutput> {
  return aiAnomalyInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAnomalyInsightsPrompt',
  input: { schema: AiAnomalyInsightsInputSchema },
  output: { schema: AiAnomalyInsightsOutputSchema },
  prompt: `You are an expert maintenance engineer specialized in motor vibration analysis.

Analyze the following 50 vibration RMS data points from a motor's Z-axis. Each data point represents an RMS value taken over one second, forming a 50-second time series.

Identify any potential anomalies, such as sudden spikes, drops, or sustained unusual patterns that deviate from normal operation. Also, note any trends (e.g., gradual increase or decrease, cyclic behavior) in the data over this period.

Provide a concise summary of your key observations and insights regarding the motor's health based on this data. Focus on actionable insights and potential implications for maintenance.

Vibration Data: {{{vibrationData}}}`,
});

const aiAnomalyInsightsFlow = ai.defineFlow(
  {
    name: 'aiAnomalyInsightsFlow',
    inputSchema: AiAnomalyInsightsInputSchema,
    outputSchema: AiAnomalyInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
