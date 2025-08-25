'use server';

import { careerPathRecommendation, CareerPathRecommendationInput, CareerPathRecommendationOutput } from '@/ai/flows/career-path-recommendation';
import { skillGapAnalysis, SkillGapAnalysisInput, SkillGapAnalysisOutput } from '@/ai/flows/skill-gap-analysis';

export async function getCareerPath(
  input: CareerPathRecommendationInput
): Promise<CareerPathRecommendationOutput | { error: string }> {
  try {
    const result = await careerPathRecommendation(input);
    return result;
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred while recommending a career path.' };
  }
}

export async function getSkillGap(
  input: SkillGapAnalysisInput
): Promise<SkillGapAnalysisOutput | { error: string }> {
  try {
    const result = await skillGapAnalysis(input);
    return result;
  } catch (e: any) {
    console.error(e);
    return { error: e.message || 'An unknown error occurred during skill gap analysis.' };
  }
}
