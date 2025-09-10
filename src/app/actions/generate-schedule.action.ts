'use server';

import {
  generateOptimalSchedule,
  GenerateOptimalScheduleInput,
  GenerateOptimalScheduleOutput,
} from '@/ai/flows/generate-optimal-schedule';
import { z } from 'zod';

const TimeConstraintSchema = z.object({
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']),
  startTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
  endTime: z.string().regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/),
});

const CoursePreferenceSchema = z.object({
  subject: z.string(),
  teacher: z.string(),
  timeConstraints: z.array(TimeConstraintSchema),
});

const ActionInputSchema = z.object({
  coursePreferences: z.array(CoursePreferenceSchema),
  personalTimeConstraints: z.array(TimeConstraintSchema),
});

export async function generateScheduleAction(
  input: GenerateOptimalScheduleInput
): Promise<{ success: true; data: GenerateOptimalScheduleOutput } | { success: false; error: string }> {
  try {
    const validatedInput = ActionInputSchema.parse(input);
    const result = await generateOptimalSchedule(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    console.error('[Generate Schedule Action Error]', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred while generating the schedule.';
    return { success: false, error: errorMessage };
  }
}
