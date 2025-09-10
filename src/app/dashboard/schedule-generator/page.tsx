'use client';

import { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  GenerateOptimalScheduleFormSchema,
  GenerateOptimalScheduleFormValues,
} from './schema';
import { generateScheduleAction } from '@/app/actions/generate-schedule.action';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { PlusCircle, Trash2, Bot, Loader2, CalendarDays, BarChartHorizontal } from 'lucide-react';
import { GenerateOptimalScheduleOutput } from '@/ai/flows/generate-optimal-schedule';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const;

function ScheduleResult({ result }: { result: GenerateOptimalScheduleOutput }) {
  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CalendarDays/>
          Your Optimal Schedule
          </CardTitle>
        <CardDescription>
          Here is the AI-generated schedule based on your preferences.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Subject</TableHead>
              <TableHead>Teacher</TableHead>
              <TableHead>Day</TableHead>
              <TableHead>Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {result.schedule.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.subject}</TableCell>
                <TableCell>{item.teacher}</TableCell>
                <TableCell>{item.day}</TableCell>
                <TableCell>{`${item.startTime} - ${item.endTime}`}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Alert className="mt-6">
            <BarChartHorizontal className="h-4 w-4" />
            <AlertTitle className="font-headline">AI Reasoning</AlertTitle>
            <AlertDescription>
                <p className="mt-2 text-sm text-muted-foreground">{result.reasoning}</p>
            </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}

export default function ScheduleGeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GenerateOptimalScheduleOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<GenerateOptimalScheduleFormValues>({
    resolver: zodResolver(GenerateOptimalScheduleFormSchema),
    defaultValues: {
      coursePreferences: [
        { subject: '', teacher: '', timeConstraints: [{ day: 'Monday', startTime: '09:00', endTime: '10:00' }] },
      ],
      personalTimeConstraints: [],
    },
  });

  const {
    fields: courseFields,
    append: appendCourse,
    remove: removeCourse,
  } = useFieldArray({
    control: form.control,
    name: 'coursePreferences',
  });

  const {
    fields: personalFields,
    append: appendPersonal,
    remove: removePersonal,
  } = useFieldArray({
    control: form.control,
    name: 'personalTimeConstraints',
  });

  const onSubmit = async (data: GenerateOptimalScheduleFormValues) => {
    setIsLoading(true);
    setResult(null);
    const response = await generateScheduleAction(data);
    setIsLoading(false);

    if (response.success) {
      setResult(response.data);
      toast({
        title: 'Schedule Generated!',
        description: 'Your optimal schedule is ready.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Error Generating Schedule',
        description: response.error,
      });
    }
  };

  return (
    <>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Course Preferences</CardTitle>
              <CardDescription>
                Add the courses you want to take, your preferred teachers, and available times.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {courseFields.map((course, courseIndex) => (
                <Card key={course.id} className="p-4 bg-background">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold">Course #{courseIndex + 1}</h3>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCourse(courseIndex)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Subject</Label>
                      <Input {...form.register(`coursePreferences.${courseIndex}.subject`)} />
                      {form.formState.errors.coursePreferences?.[courseIndex]?.subject && <p className="text-sm text-destructive mt-1">{form.formState.errors.coursePreferences[courseIndex]?.subject?.message}</p>}
                    </div>
                    <div>
                      <Label>Teacher</Label>
                      <Input {...form.register(`coursePreferences.${courseIndex}.teacher`)} />
                      {form.formState.errors.coursePreferences?.[courseIndex]?.teacher && <p className="text-sm text-destructive mt-1">{form.formState.errors.coursePreferences[courseIndex]?.teacher?.message}</p>}
                    </div>
                  </div>
                  <CourseTimeConstraints control={form.control} courseIndex={courseIndex} errors={form.formState.errors} />
                </Card>
              ))}
            </CardContent>
            <CardFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  appendCourse({
                    subject: '',
                    teacher: '',
                    timeConstraints: [{ day: 'Monday', startTime: '', endTime: '' }],
                  })
                }
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Course Preference
              </Button>
            </CardFooter>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Personal Time Constraints</CardTitle>
              <CardDescription>
                Add any personal commitments or times you are unavailable.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {personalFields.map((field, index) => (
                 <div key={field.id} className="flex gap-4 items-end p-2 border rounded-md">
                    <div className="flex-1 grid md:grid-cols-3 gap-4">
                      <TimeConstraintFields control={form.control} parentFieldName={`personalTimeConstraints.${index}`} errors={form.formState.errors}/>
                    </div>
                  <Button type="button" variant="ghost" size="icon" onClick={() => removePersonal(index)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </CardContent>
            <CardFooter>
            <Button
                type="button"
                variant="outline"
                onClick={() => appendPersonal({ day: 'Monday', startTime: '', endTime: '' })}
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Personal Constraint
              </Button>
            </CardFooter>
          </Card>

          <div className="flex justify-end">
            <Button type="submit" size="lg" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Bot className="mr-2 h-4 w-4" /> Generate Optimal Schedule
                </>
              )}
            </Button>
          </div>
        </div>
      </form>
      {result && <ScheduleResult result={result} />}
    </>
  );
}


function CourseTimeConstraints({ control, courseIndex, errors }: { control: any; courseIndex: number; errors: any }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `coursePreferences.${courseIndex}.timeConstraints`,
  });

  return (
    <div className="space-y-4 mt-4">
      <Label>Time Constraints</Label>
      {errors.coursePreferences?.[courseIndex]?.timeConstraints?.message && <p className="text-sm text-destructive mt-1">{errors.coursePreferences?.[courseIndex]?.timeConstraints?.message}</p>}
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-4 items-end p-2 border rounded-md">
          <div className="flex-1 grid md:grid-cols-3 gap-4">
            <TimeConstraintFields control={control} parentFieldName={`coursePreferences.${courseIndex}.timeConstraints.${index}`} errors={errors}/>
          </div>
          <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      ))}
      <Button
        type="button"
        size="sm"
        variant="secondary"
        onClick={() => append({ day: 'Monday', startTime: '', endTime: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Time
      </Button>
    </div>
  );
}

function TimeConstraintFields({ control, parentFieldName, errors }: { control: any, parentFieldName: string; errors: any}) {
  const fieldNameParts = parentFieldName.split('.');
  let errorObject = errors;
  for(const part of fieldNameParts) {
    if(errorObject && part in errorObject) {
      errorObject = errorObject[part];
    } else {
      errorObject = undefined;
      break;
    }
  }

  return (
    <>
      <Controller
        control={control}
        name={`${parentFieldName}.day`}
        render={({ field }) => (
          <div className="space-y-1">
            <Label>Day</Label>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <SelectTrigger><SelectValue placeholder="Select a day" /></SelectTrigger>
              <SelectContent>
                {WEEK_DAYS.map(day => <SelectItem key={day} value={day}>{day}</SelectItem>)}
              </SelectContent>
            </Select>
            {errorObject?.day && <p className="text-sm text-destructive mt-1">{errorObject.day.message}</p>}
          </div>
        )}
      />
      <div className="space-y-1">
        <Label>Start Time</Label>
        <Input type="time" {...control.register(`${parentFieldName}.startTime`)} />
        {errorObject?.startTime && <p className="text-sm text-destructive mt-1">{errorObject.startTime.message}</p>}
      </div>
      <div className="space-y-1">
        <Label>End Time</Label>
        <Input type="time" {...control.register(`${parentFieldName}.endTime`)} />
        {errorObject?.endTime && <p className="text-sm text-destructive mt-1">{errorObject.endTime.message}</p>}
      </div>
    </>
  );
}
