'use server';
/**
 * @fileOverview AI-powered career roadmap generator.
 *
 * - generateRoadmap - A function that generates a roadmap for a given career.
 * - RoadmapInput - The input type for the generateRoadmap function.
 * - RoadmapOutput - The return type for the generateRoadmap function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RoadmapInputSchema = z.object({
  career: z.string().describe('The career title to generate a roadmap for.'),
});

export type RoadmapInput = z.infer<typeof RoadmapInputSchema>;

const RoadmapOutputSchema = z.object({
  steps: z.array(z.object({
    title: z.string().describe('The title of the roadmap step.'),
    description: z.string().describe('A detailed description of the step, including actions to take.'),
  })).describe('An array of steps to follow for the career path.'),
});

export type RoadmapOutput = z.infer<typeof RoadmapOutputSchema>;

export async function generateRoadmap(
  input: RoadmapInput
): Promise<RoadmapOutput> {
  return roadmapGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'roadmapGeneratorPrompt',
  input: { schema: RoadmapInputSchema },
  output: { schema: RoadmapOutputSchema },
  prompt: `You are an expert career counselor. A user wants a detailed, step-by-step roadmap for a specific career.

  Generate a realistic and comprehensive roadmap for the following career: {{{career}}}
  
  The roadmap should be broken down into clear, actionable steps. For each step, provide a concise title and a detailed description.
  
  Example for "Data Scientist":
  {
    "steps": [
      {
        "title": "Build Foundational Knowledge",
        "description": "Obtain a bachelor's degree in a quantitative field like Computer Science, Statistics, or Mathematics. Focus on courses in linear algebra, calculus, probability, and programming fundamentals."
      },
      {
        "title": "Master Core Technical Skills",
        "description": "Become proficient in Python and its data science libraries (Pandas, NumPy, Scikit-learn). Learn SQL for data manipulation and querying. Understand machine learning concepts and algorithms."
      },
      {
        "title": "Develop Practical Experience",
        "description": "Work on personal projects showcased on a GitHub portfolio. Participate in Kaggle competitions to solve real-world data problems. Seek internships or entry-level roles in data analysis."
      }
    ]
  }

  Return the response in JSON format.
  `,
});

const roadmapGeneratorFlow = ai.defineFlow(
  {
    name: 'roadmapGeneratorFlow',
    inputSchema: RoadmapInputSchema,
    outputSchema: RoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
