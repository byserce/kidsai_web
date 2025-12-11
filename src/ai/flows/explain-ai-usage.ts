'use server';

/**
 * @fileOverview Explains the AI usage in the app, specifically how Google Gemini (Firebase Vertex AI) is used for image analysis.
 *
 * - explainAIUsage - A function that returns the explanation of AI usage.
 * - ExplainAIUsageOutput - The return type for the explainAIUsage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainAIUsageOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'Explanation of how the app uses Google Gemini (Firebase Vertex AI) for image analysis, emphasizing that data is transient and not used for model training.'
    ),
});
export type ExplainAIUsageOutput = z.infer<typeof ExplainAIUsageOutputSchema>;

export async function explainAIUsage(): Promise<ExplainAIUsageOutput> {
  return explainAIUsageFlow();
}

const prompt = ai.definePrompt({
  name: 'explainAIUsagePrompt',
  output: {schema: ExplainAIUsageOutputSchema},
  prompt: `Explain how this app uses Google Gemini (Firebase Vertex AI) for image analysis. Emphasize that the data is transient and is not used for model training. The explanation should be clear, concise, and reassuring to users concerned about privacy.`,
});

const explainAIUsageFlow = ai.defineFlow(
  {
    name: 'explainAIUsageFlow',
    outputSchema: ExplainAIUsageOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
