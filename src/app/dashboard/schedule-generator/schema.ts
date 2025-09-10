import { z } from 'zod';

export const TimeConstraintSchema = z.object({
  day: z.enum(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], {
    required_error: 'Day is required.',
  }),
  startTime: z
    .string()
    .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)'),
  endTime: z
    .string()
    .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)'),
});

export const CoursePreferenceSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  teacher: z.string().min(1, 'Teacher is required'),
  timeConstraints: z
    .array(TimeConstraintSchema)
    .min(1, 'At least one time constraint is required for a course'),
});

export const GenerateOptimalScheduleFormSchema = z
  .object({
    coursePreferences: z
      .array(CoursePreferenceSchema)
      .min(1, 'At least one course preference is required'),
    personalTimeConstraints: z.array(TimeConstraintSchema),
  })
  .refine(
    (data) => {
      // Custom validation to check for overlapping times can be added here if needed
      return true;
    },
    {
      message: 'Schedules have overlapping times',
      path: ['personalTimeConstraints'],
    }
  );

export type GenerateOptimalScheduleFormValues = z.infer<
  typeof GenerateOptimalScheduleFormSchema
>;
