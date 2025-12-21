// src/ai/flows/generate-project-ideas.ts
'use server';
/**
 * @fileOverview An AI agent for generating project ideas for a developer portfolio.
 *
 * - generateProjectIdeas - A function that generates project ideas based on the developer's skills and interests.
 * - GenerateProjectIdeasInput - The input type for the generateProjectIdeas function.
 * - GenerateProjectIdeasOutput - The return type for the generateProjectIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectIdeasInputSchema = z.object({
  ideasAndInterests: z
    .string()
    .describe('A description of the developer\'s project ideas and interests.'),
});
export type GenerateProjectIdeasInput = z.infer<
  typeof GenerateProjectIdeasInputSchema
>;

const GenerateProjectIdeasOutputSchema = z.object({
  projectIdeas: z
    .array(z.string())
    .describe('A list of exactly 3 comprehensive project ideas based on the provided ideas and interests.'),
});
export type GenerateProjectIdeasOutput = z.infer<
  typeof GenerateProjectIdeasOutputSchema
>;

export async function generateProjectIdeas(
  input: GenerateProjectIdeasInput
): Promise<GenerateProjectIdeasOutput> {
  return generateProjectIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectIdeasPrompt',
  input: {schema: GenerateProjectIdeasInputSchema},
  output: {schema: GenerateProjectIdeasOutputSchema},
  prompt: `You are an AI assistant that helps developers brainstorm and flesh out project ideas for their portfolio.

  Based on the developer's project blueprint or initial ideas, suggest exactly 3 comprehensive and related or expanded project ideas that would be suitable for their portfolio. Each idea should be a single, detailed sentence.

  Ideas and Interests: {{{ideasAndInterests}}}

  Project Ideas:
  `,
});

const generateProjectIdeasFlow = ai.defineFlow(
  {
    name: 'generateProjectIdeasFlow',
    inputSchema: GenerateProjectIdeasInputSchema,
    outputSchema: GenerateProjectIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
