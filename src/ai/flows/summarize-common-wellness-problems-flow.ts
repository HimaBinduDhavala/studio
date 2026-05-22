'use server';
/**
 * @fileOverview A Genkit flow for summarizing common digital wellness problems from student feedback.
 *
 * - summarizeCommonWellnessProblems - A function that handles the summarization process.
 * - SummarizeCommonWellnessProblemsInput - The input type for the summarizeCommonWellnessProblems function.
 * - SummarizeCommonWellnessProblemsOutput - The return type for the summarizeCommonWellnessProblems function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeCommonWellnessProblemsInputSchema = z.object({
  feedbackEntries: z.array(z.string()).describe('An array of anonymous student feedback entries, each containing details about age, habits, and stress levels.'),
});
export type SummarizeCommonWellnessProblemsInput = z.infer<typeof SummarizeCommonWellnessProblemsInputSchema>;

const SummarizeCommonWellnessProblemsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of common digital wellness problems identified from the feedback entries.'),
});
export type SummarizeCommonWellnessProblemsOutput = z.infer<typeof SummarizeCommonWellnessProblemsOutputSchema>;

export async function summarizeCommonWellnessProblems(input: SummarizeCommonWellnessProblemsInput): Promise<SummarizeCommonWellnessProblemsOutput> {
  return summarizeCommonWellnessProblemsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCommonWellnessProblemsPrompt',
  input: { schema: SummarizeCommonWellnessProblemsInputSchema },
  output: { schema: SummarizeCommonWellnessProblemsOutputSchema },
  prompt: `You are an expert digital wellness analyst. Your task is to identify and summarize the common digital wellness problems reported by students based on the provided anonymous feedback entries. Focus on recurring themes, prevalent issues, and key insights regarding screen time, digital habits, stress, and their impact on well-being.

Feedback Entries:
{{#each feedbackEntries}}
- {{this}}
{{/each}}

Provide a concise summary highlighting the most common issues.`,
});

const summarizeCommonWellnessProblemsFlow = ai.defineFlow(
  {
    name: 'summarizeCommonWellnessProblemsFlow',
    inputSchema: SummarizeCommonWellnessProblemsInputSchema,
    outputSchema: SummarizeCommonWellnessProblemsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
