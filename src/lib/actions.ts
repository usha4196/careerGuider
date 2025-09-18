
'use server';

import {
  generateCareerPathRecommendations,
  type CareerPathRecommendationsInput,
  type CareerPathRecommendationsOutput,
} from '@/ai/flows/ai-career-path-recommendations';
import {
  askAiMentor,
  type AskAiMentorInput,
  type AskAiMentorOutput,
} from '@/ai/flows/ai-question-answering';
import {
    generateRoadmap,
    type RoadmapInput,
    type RoadmapOutput,
} from '@/ai/flows/ai-roadmap-generator';

export async function getCareerRecommendations(
  input: CareerPathRecommendationsInput
): Promise<CareerPathRecommendationsOutput | { error: string }> {
  try {
    const result = await generateCareerPathRecommendations(input);
    return result;
  } catch (error) {
    console.error('Error in getCareerRecommendations:', error);
    return { error: 'Failed to get career recommendations. Please try again.' };
  }
}

export async function getAiMentorResponse(
  input: AskAiMentorInput
): Promise<AskAiMentorOutput | { error: string }> {
  try {
    const result = await askAiMentor(input);
    return result;
  } catch (error) {
    console.error('Error in getAiMentorResponse:', error);
    return { error: 'Failed to get a response from the AI mentor. Please try again.' };
  }
}

export async function getRoadmap(
    input: RoadmapInput
  ): Promise<RoadmapOutput | { error: string }> {
    try {
      const result = await generateRoadmap(input);
      return result;
    } catch (error) {
      console.error('Error in getRoadmap:', error);
      return { error: 'Failed to generate the roadmap. Please try again.' };
    }
  }
