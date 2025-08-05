// Emotion-aware tutoring flow implemented using Genkit.
'use server';

/**
 * @fileOverview An emotion-aware AI tutoring agent.
 *
 * - emotionAwareTutoring - A function that handles the emotion-aware tutoring process.
 * - EmotionAwareTutoringInput - The input type for the emotionAwareTutoring function.
 * - EmotionAwareTutoringOutput - The return type for the emotionAwareTutoring function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmotionAwareTutoringInputSchema = z.object({
  studentMessage: z.string().describe('The student\s message or question.'),
  emotion: z.string().describe('The student\s current emotional state (e.g., frustrated, confident).'),
  topic: z.string().describe('The topic the student is studying (e.g., Thermodynamics).'),
  difficulty: z.string().describe('The difficulty level of the question (e.g., Easy, Medium, Hard).'),
});
export type EmotionAwareTutoringInput = z.infer<typeof EmotionAwareTutoringInputSchema>;

const EmotionAwareTutoringOutputSchema = z.object({
  tutoringResponse: z.string().describe('The AI tutor\s response, adapted to the student\s emotional state.'),
});
export type EmotionAwareTutoringOutput = z.infer<typeof EmotionAwareTutoringOutputSchema>;

export async function emotionAwareTutoring(input: EmotionAwareTutoringInput): Promise<EmotionAwareTutoringOutput> {
  return emotionAwareTutoringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emotionAwareTutoringPrompt',
  input: {schema: EmotionAwareTutoringInputSchema},
  output: {schema: EmotionAwareTutoringOutputSchema},
  prompt: `You are an encouraging JEE tutor, adept at helping students learn and build confidence.  You are helping a student who is feeling {{{emotion}}} learn about {{{topic}}}. The student is working on {{{difficulty}}} level problems.

Respond to the student\s message in a way that acknowledges their emotional state and provides helpful guidance and support.

Student Message: {{{studentMessage}}} `,
});

const emotionAwareTutoringFlow = ai.defineFlow(
  {
    name: 'emotionAwareTutoringFlow',
    inputSchema: EmotionAwareTutoringInputSchema,
    outputSchema: EmotionAwareTutoringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
