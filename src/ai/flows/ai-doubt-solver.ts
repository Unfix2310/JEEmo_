'use server';

/**
 * @fileOverview An AI doubt solver for JEE preparation.
 *
 * - aiDoubtSolver - A function that handles the AI doubt solving process.
 * - AIDoubtSolverInput - The input type for the aiDoubtSolver function.
 * - AIDoubtSolverOutput - The return type for the aiDoubtSolver function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDoubtSolverInputSchema = z.object({
  question: z.string().describe('The multiple choice question that was asked.'),
  studentAnswer: z.string().describe('The answer selected by the student.'),
  correctAnswer: z.string().describe('The correct answer to the question.'),
  studentMessage: z.string().describe('The student message that contains their doubt, e.g. "why is B wrong?"'),
});
export type AIDoubtSolverInput = z.infer<typeof AIDoubtSolverInputSchema>;

const AIDoubtSolverOutputSchema = z.object({
  explanation: z.string().describe('The AI explanation of why the student answer is wrong and why the correct answer is right.'),
});
export type AIDoubtSolverOutput = z.infer<typeof AIDoubtSolverOutputSchema>;

export async function aiDoubtSolver(input: AIDoubtSolverInput): Promise<AIDoubtSolverOutput> {
  return aiDoubtSolverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDoubtSolverPrompt',
  input: {schema: AIDoubtSolverInputSchema},
  output: {schema: AIDoubtSolverOutputSchema},
  prompt: `You are an expert JEE tutor, skilled at explaining complex concepts in a simple way.

You will be given a multiple choice question, the student's answer, the correct answer, and the student's question about their doubt.

Your job is to explain why the student's answer is wrong and why the correct answer is right, in a way that is easy for the student to understand.

Question: {{{question}}}
Student's Answer: {{{studentAnswer}}}
Correct Answer: {{{correctAnswer}}}
Student's Doubt: {{{studentMessage}}} `,
});

const aiDoubtSolverFlow = ai.defineFlow(
  {
    name: 'aiDoubtSolverFlow',
    inputSchema: AIDoubtSolverInputSchema,
    outputSchema: AIDoubtSolverOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
