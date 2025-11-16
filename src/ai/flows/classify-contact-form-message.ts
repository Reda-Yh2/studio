'use server';

/**
 * @fileOverview Classifies contact form messages by sentiment, topic, and priority using GenAI.
 *
 * - classifyContactFormMessage - A function that handles the classification process.
 * - ClassifyContactFormMessageInput - The input type for the classifyContactFormMessage function.
 * - ClassifyContactFormMessageOutput - The return type for the classifyContactFormMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyContactFormMessageInputSchema = z.object({
  message: z.string().describe('The message from the contact form.'),
});
export type ClassifyContactFormMessageInput = z.infer<
  typeof ClassifyContactFormMessageInputSchema
>;

const ClassifyContactFormMessageOutputSchema = z.object({
  sentiment: z
    .string()
    .describe(
      'The sentiment of the message (e.g., positive, negative, neutral).'
    ),
  topic: z.string().describe('The topic of the message (e.g., job inquiry, collaboration, bug report).'),
  priority: z
    .string()
    .describe(
      'The priority of the message (e.g., high, medium, low) based on urgency and importance.'
    ),
});
export type ClassifyContactFormMessageOutput = z.infer<
  typeof ClassifyContactFormMessageOutputSchema
>;

export async function classifyContactFormMessage(
  input: ClassifyContactFormMessageInput
): Promise<ClassifyContactFormMessageOutput> {
  return classifyContactFormMessageFlow(input);
}

const classifyContactFormMessagePrompt = ai.definePrompt({
  name: 'classifyContactFormMessagePrompt',
  input: {schema: ClassifyContactFormMessageInputSchema},
  output: {schema: ClassifyContactFormMessageOutputSchema},
  prompt: `Analyze the following message from a contact form and classify it by sentiment, topic, and priority.\n\nMessage: {{{message}}}\n\nSentiment: (positive, negative, or neutral)\nTopic: (job inquiry, collaboration, bug report, etc.)\nPriority: (high, medium, or low)`,
});

const classifyContactFormMessageFlow = ai.defineFlow(
  {
    name: 'classifyContactFormMessageFlow',
    inputSchema: ClassifyContactFormMessageInputSchema,
    outputSchema: ClassifyContactFormMessageOutputSchema,
  },
  async input => {
    const {output} = await classifyContactFormMessagePrompt(input);
    return output!;
  }
);
