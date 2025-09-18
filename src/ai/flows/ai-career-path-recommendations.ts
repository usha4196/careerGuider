'use server';
/**
 * @fileOverview AI-powered career path recommendation flow.
 *
 * - generateCareerPathRecommendations - A function that generates personalized career recommendations.
 * - CareerPathRecommendationsInput - The input type for the generateCareerPathRecommendations function.
 * - CareerPathRecommendationsOutput - The return type for the generateCareerPathRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerPathRecommendationsInputSchema = z.object({
  interests: z
    .string()
    .describe('The interests of the student, comma separated.'),
  skills: z.string().describe('The skills of the student, comma separated.'),
  academicPerformance: z
    .string()
    .describe('The academic performance of the student.'),
  achievements: z.string().describe('The achievements of the student.'),
});

export type CareerPathRecommendationsInput = z.infer<
  typeof CareerPathRecommendationsInputSchema
>;

const CareerPathRecommendationsOutputSchema = z.object({
  careerRecommendations: z
    .string()
    .describe('Personalized career recommendations for the student. Should be a comma-separated list.'),
  roadmap: z.string().describe('A step-by-step roadmap to reach career goals, with each step separated by a period.'),
  suggestedResources: z.object({
    courses: z.array(z.string()).describe('A list of suggested online courses (e.g., from Coursera, Udemy).'),
    books: z.array(z.string()).describe('A list of suggested books.'),
    onlinePlatforms: z.array(z.string()).describe('A list of suggested online platforms and tutorials (e.g., LeetCode, freeCodeCamp).'),
  }).describe('Suggested educational resources.'),
  suggestedInternshipsHackathonsChallenges: z
    .string()
    .describe('Suggested internships, hackathons, and challenges.'),
});

export type CareerPathRecommendationsOutput = z.infer<
  typeof CareerPathRecommendationsOutputSchema
>;

export async function generateCareerPathRecommendations(
  input: CareerPathRecommendationsInput
): Promise<CareerPathRecommendationsOutput> {
  return careerPathRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerPathRecommendationsPrompt',
  input: {schema: CareerPathRecommendationsInputSchema},
  output: {schema: CareerPathRecommendationsOutputSchema},
  prompt: `You are an AI career mentor providing personalized career recommendations to students.

  Based on the student's interests, skills, academic performance, and achievements, provide personalized career recommendations, a roadmap to reach career goals, suggest resources, and suggest internships, hackathons, and challenges.

  Interests: {{{interests}}}
  Skills: {{{skills}}}
  Academic Performance: {{{academicPerformance}}}
  Achievements: {{{achievements}}}
  
  Here is a valid example of the desired format:
  {
    "careerRecommendations": "Software Engineer, Data Scientist",
    "roadmap": "1. Get a degree in computer science. 2. Learn key programming languages. 3. Build a portfolio of projects. 4. Gain practical experience through an internship.",
    "suggestedResources": {
        "courses": ["Coursera's 'Google Data Analytics Professional Certificate'", "Udemy's 'Python for Data Science and Machine Learning Bootcamp'"],
        "books": ["'Cracking the Coding Interview' by Gayle Laakmann McDowell", "'The Pragmatic Programmer' by Andrew Hunt"],
        "onlinePlatforms": ["LeetCode for coding practice", "freeCodeCamp for tutorials", "Kaggle for data science competitions"]
    },
    "suggestedInternshipsHackathonsChallenges": "Google Summer of Code, Major League Hacking, HackMIT"
  }
  
  Return the response in JSON format.
  `,
});

const careerPathRecommendationsFlow = ai.defineFlow(
  {
    name: 'careerPathRecommendationsFlow',
    inputSchema: CareerPathRecommendationsInputSchema,
    outputSchema: CareerPathRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
