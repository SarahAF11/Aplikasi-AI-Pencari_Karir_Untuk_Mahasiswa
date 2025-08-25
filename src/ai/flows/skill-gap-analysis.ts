'use server';

/**
 * @fileOverview Skill gap analysis flow.
 *
 * - skillGapAnalysis - A function that handles the skill gap analysis process.
 * - SkillGapAnalysisInput - The input type for the skillGapAnalysis function.
 * - SkillGapAnalysisOutput - The return type for the skillGapAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillGapAnalysisInputSchema = z.object({
  profile: z
    .string()
    .describe("The student's profile, including CV, educational background, and interests."),
  jobDescription: z.string().describe('The description of the desired job.'),
});
export type SkillGapAnalysisInput = z.infer<typeof SkillGapAnalysisInputSchema>;

const SkillGapAnalysisOutputSchema = z.object({
  skillGaps: z.array(z.string()).describe('The list of missing skills.'),
  recommendedCourses: z
    .array(z.string())
    .describe('The list of recommended courses or training.'),
});
export type SkillGapAnalysisOutput = z.infer<typeof SkillGapAnalysisOutputSchema>;

export async function skillGapAnalysis(input: SkillGapAnalysisInput): Promise<SkillGapAnalysisOutput> {
  return skillGapAnalysisFlow(input);
}

const skillGapAnalysisPrompt = ai.definePrompt({
  name: 'skillGapAnalysisPrompt',
  input: {schema: SkillGapAnalysisInputSchema},
  output: {schema: SkillGapAnalysisOutputSchema},
  prompt: `You are a career advisor. Analyze the student's profile and the job description to identify skill gaps and recommend relevant courses or training.

Student Profile:
{{{profile}}}

Job Description:
{{{jobDescription}}}

Identify the skill gaps and recommend courses to fill these gaps.
`,
});

const skillGapAnalysisFlow = ai.defineFlow(
  {
    name: 'skillGapAnalysisFlow',
    inputSchema: SkillGapAnalysisInputSchema,
    outputSchema: SkillGapAnalysisOutputSchema,
  },
  async input => {
    const {output} = await skillGapAnalysisPrompt(input);
    return output!;
  }
);
