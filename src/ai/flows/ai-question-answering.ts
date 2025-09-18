'use server';

/**
 * @fileOverview An AI agent that answers questions about career options, required skills, and resources.
 *
 * - askAiMentor - A function that handles the question answering process.
 * - AskAiMentorInput - The input type for the askAiMentor function.
 * - AskAiMentorOutput - The return type for the askAiMentor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskAiMentorInputSchema = z.object({
  question: z.string().describe('The question to ask the AI mentor.'),
});
export type AskAiMentorInput = z.infer<typeof AskAiMentorInputSchema>;

const AskAiMentorOutputSchema = z.object({
  answer: z.string().describe('The answer from the AI mentor.'),
});
export type AskAiMentorOutput = z.infer<typeof AskAiMentorOutputSchema>;

export async function askAiMentor(input: AskAiMentorInput): Promise<AskAiMentorOutput> {
  return askAiMentorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askAiMentorPrompt',
  input: {schema: AskAiMentorInputSchema},
  output: {schema: AskAiMentorOutputSchema},
  prompt: `You are an AI career mentor. A student will ask you a question about career options, required skills, and resources. Provide a helpful and informative answer.

Question: {{{question}}}`,
});

const askAiMentorFlow = ai.defineFlow(
  {
    name: 'askAiMentorFlow',
    inputSchema: AskAiMentorInputSchema,
    outputSchema: AskAiMentorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
