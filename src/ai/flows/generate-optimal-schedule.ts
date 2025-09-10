'use server';

/**
 * @fileOverview Schedule generation flow.
 *
 * This file defines a Genkit flow for generating an optimal schedule based on user preferences.
 * It includes the input and output schemas, the flow definition, and an exported function to trigger the flow.
 *
 * @exports generateOptimalSchedule - Function to generate an optimal schedule.
 * @exports GenerateOptimalScheduleInput - The input type for the generateOptimalSchedule function.
 * @exports GenerateOptimalScheduleOutput - The return type for the generateOptimalSchedule function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TimeConstraintSchema = z.object({
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).describe('Start time in HH:MM format (24-hour format).'),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).describe('End time in HH:MM format (24-hour format).'),
});

const CoursePreferenceSchema = z.object({
  subject: z.string().describe('The subject of the course (e.g., Math, History, English).'),
  teacher: z.string().describe('The preferred teacher for the course.'),
  timeConstraints: z.array(TimeConstraintSchema).describe('Specific time constraints for the course.'),
});

const GenerateOptimalScheduleInputSchema = z.object({
  coursePreferences: z.array(CoursePreferenceSchema).describe('An array of course preferences provided by the student.'),
  personalTimeConstraints: z.array(TimeConstraintSchema).describe('Personal time constraints when the student is unavailable.'),
});
export type GenerateOptimalScheduleInput = z.infer<typeof GenerateOptimalScheduleInputSchema>;

const ScheduledCourseSchema = z.object({
  subject: z.string().describe('The subject of the course.'),
  teacher: z.string().describe('The teacher for the course.'),
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']),
  startTime: z.string().describe('Start time in HH:MM format.'),
  endTime: z.string().describe('End time in HH:MM format.'),
});

const GenerateOptimalScheduleOutputSchema = z.object({
  schedule: z.array(ScheduledCourseSchema).describe('The generated optimal schedule.'),
  reasoning: z.string().describe('The reasoning behind the generated schedule.'),
});
export type GenerateOptimalScheduleOutput = z.infer<typeof GenerateOptimalScheduleOutputSchema>;

export async function generateOptimalSchedule(input: GenerateOptimalScheduleInput): Promise<GenerateOptimalScheduleOutput> {
  return generateOptimalScheduleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateOptimalSchedulePrompt',
  input: {schema: GenerateOptimalScheduleInputSchema},
  output: {schema: GenerateOptimalScheduleOutputSchema},
  prompt: `You are a schedule optimization expert. Given a student's course preferences and personal time constraints, generate an optimal schedule that balances course load and personal time. Ensure that the generated schedule respects all time constraints and maximizes the student's preferences. Explain your reasoning for the generated schedule.

Course Preferences:
{{#each coursePreferences}}
- Subject: {{this.subject}}, Teacher: {{this.teacher}}, Time Constraints: {{#each this.timeConstraints}}{{this.day}} from {{this.startTime}} to {{this.endTime}}{{/each}}
{{/each}}

Personal Time Constraints:
{{#each personalTimeConstraints}}
- {{this.day}} from {{this.startTime}} to {{this.endTime}}
{{/each}}`,
});

const generateOptimalScheduleFlow = ai.defineFlow(
  {
    name: 'generateOptimalScheduleFlow',
    inputSchema: GenerateOptimalScheduleInputSchema,
    outputSchema: GenerateOptimalScheduleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
