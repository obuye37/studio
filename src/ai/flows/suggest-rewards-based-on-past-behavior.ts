'use server';
/**
 * @fileOverview An AI agent that suggests rewards based on past user behavior.
 *
 * - suggestRewardsBasedOnPastBehavior - A function that handles the reward suggestion process.
 * - SuggestRewardsInput - The input type for the suggestRewardsBasedOnPastBehavior function.
 * - SuggestRewardsOutput - The return type for the suggestRewardsBasedOnPastBehavior function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRewardsInputSchema = z.object({
  pastPurchases: z
    .array(z.string())
    .describe('A list of names of objects the user has purchased in the past.'),
  availableRewards: z
    .array(z.string())
    .describe('A list of names of objects the user has not yet purchased.'),
});
export type SuggestRewardsInput = z.infer<typeof SuggestRewardsInputSchema>;

const SuggestRewardsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe(
      'A list of names of objects the user might be interested in, based on their past purchases.'
    ),
});
export type SuggestRewardsOutput = z.infer<typeof SuggestRewardsOutputSchema>;

export async function suggestRewardsBasedOnPastBehavior(
  input: SuggestRewardsInput
): Promise<SuggestRewardsOutput> {
  return suggestRewardsBasedOnPastBehaviorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRewardsPrompt',
  input: {schema: SuggestRewardsInputSchema},
  output: {schema: SuggestRewardsOutputSchema},
  prompt: `You are a personal shopping assistant that helps users discover new rewards they might be interested in.

  Based on the user's past purchases, suggest rewards from the available rewards list that the user might be interested in.

  Past Purchases: {{pastPurchases}}
  Available Rewards: {{availableRewards}}`,
});

const suggestRewardsBasedOnPastBehaviorFlow = ai.defineFlow(
  {
    name: 'suggestRewardsBasedOnPastBehaviorFlow',
    inputSchema: SuggestRewardsInputSchema,
    outputSchema: SuggestRewardsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
