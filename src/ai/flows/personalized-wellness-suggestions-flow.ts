'use server';
/**
 * @fileOverview A Genkit flow for generating personalized digital wellness suggestions.
 *
 * - personalizeWellnessSuggestions - A function that provides personalized digital wellness suggestions.
 * - PersonalizedWellnessSuggestionsInput - The input type for the personalizeWellnessSuggestions function.
 * - PersonalizedWellnessSuggestionsOutput - The return type for the personalizeWellnessSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedWellnessSuggestionsInputSchema = z.object({
  screenTimeHours: z.number().describe('Daily screen time in hours.'),
  sleepHours: z.number().describe('Daily sleep hours.'),
  bedtimeUsage: z.boolean().describe('Whether the user uses screens at bedtime.'),
  stressLevel: z.string().describe('A description of the user\u2019s stress level.'),
  riskCategory: z
    .enum(['Healthy Balance', 'Moderate Risk', 'High Risk'])
    .describe('The calculated digital wellness risk category for the user.'),
});
export type PersonalizedWellnessSuggestionsInput = z.infer<
  typeof PersonalizedWellnessSuggestionsInputSchema
>;

const PersonalizedWellnessSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of personalized digital wellness suggestions.'),
});
export type PersonalizedWellnessSuggestionsOutput = z.infer<
  typeof PersonalizedWellnessSuggestionsOutputSchema
>;

export async function personalizeWellnessSuggestions(
  input: PersonalizedWellnessSuggestionsInput
): Promise<PersonalizedWellnessSuggestionsOutput> {
  return personalizedWellnessSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedWellnessSuggestionsPrompt',
  input: {schema: PersonalizedWellnessSuggestionsInputSchema},
  output: {schema: PersonalizedWellnessSuggestionsOutputSchema},
  prompt: `You are an AI digital wellness advisor. Your goal is to provide actionable, personalized suggestions based on a student's digital habits and risk level. The suggestions should be practical, encouraging, and tailored to help improve their digital well-being.

Here is the student's data:
Daily Screen Time: {{{screenTimeHours}}} hours
Daily Sleep Hours: {{{sleepHours}}} hours
Screen Usage at Bedtime: {{#if bedtimeUsage}}Yes{{else}}No{{/if}}
Stress Level: {{{stressLevel}}}
Digital Wellness Risk Category: {{{riskCategory}}}

Based on this information, provide a list of 3-5 personalized suggestions to help the student improve their digital wellness. Focus on specific advice related to their reported habits and risk category.

For 'Healthy Balance' users, suggest ways to maintain good habits and explore new healthy practices.
For 'Moderate Risk' users, suggest clear steps to reduce identified risks.
For 'High Risk' users, provide gentle but firm guidance towards significant changes and highlight the benefits of these changes.`,
});

const personalizedWellnessSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedWellnessSuggestionsFlow',
    inputSchema: PersonalizedWellnessSuggestionsInputSchema,
    outputSchema: PersonalizedWellnessSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
