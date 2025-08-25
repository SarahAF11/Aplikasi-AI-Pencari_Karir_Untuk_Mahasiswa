'use server';

/**
 * @fileOverview A career path recommendation AI agent.
 *
 * - careerPathRecommendation - A function that handles the career path recommendation process.
 * - CareerPathRecommendationInput - The input type for the careerPathRecommendation function.
 * - CareerPathRecommendationOutput - The return type for the careerPathRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerPathRecommendationInputSchema = z.object({
  cvDataUri: z
    .string()
    .describe(
      "A CV document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  educationHistory: z.string().describe('The educational background of the student.'),
  interests: z.string().describe('The interests of the student.'),
});
export type CareerPathRecommendationInput = z.infer<typeof CareerPathRecommendationInputSchema>;

const CareerPathRecommendationOutputSchema = z.object({
  careerPaths: z
    .array(z.object({
      jobTitle: z.string().describe('The recommended job title.'),
      jobDescription: z.string().describe('A description of the job.'),
      salaryProjection: z.string().describe('The projected salary for the job.'),
    }))
    .describe('A list of recommended career paths.'),
});
export type CareerPathRecommendationOutput = z.infer<typeof CareerPathRecommendationOutputSchema>;

export async function careerPathRecommendation(input: CareerPathRecommendationInput): Promise<CareerPathRecommendationOutput> {
  return careerPathRecommendationFlow(input);
}

const careerPathRecommendationPrompt = ai.definePrompt({
  name: 'careerPathRecommendationPrompt',
  input: {schema: CareerPathRecommendationInputSchema},
  output: {schema: CareerPathRecommendationOutputSchema},
  prompt: `You are a career counselor. A student has provided their CV, educational background, and interests. You must analyze these to recommend suitable career paths.

CV: {{media url=cvDataUri}}
Education History: {{{educationHistory}}}
Interests: {{{interests}}}

Based on this information, suggest a few (3-5) potential career paths for the student. For each career path, include a job title, a brief job description, and a salary projection.

Ensure that the output is formatted correctly.  The careerPaths array should be populated with objects, each containing jobTitle, jobDescription, and salaryProjection fields.`,
});

const careerPathRecommendationFlow = ai.defineFlow(
  {
    name: 'careerPathRecommendationFlow',
    inputSchema: CareerPathRecommendationInputSchema,
    outputSchema: CareerPathRecommendationOutputSchema,
  },
  async input => {
    const {output} = await careerPathRecommendationPrompt(input);
    return output!;
  }
);
