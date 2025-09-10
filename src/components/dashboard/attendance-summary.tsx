'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { CheckCircle } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, Tooltip } from 'recharts';

const chartData = [
  { month: 'January', present: 18, absent: 2 },
  { month: 'February', present: 19, absent: 1 },
  { month: 'March', present: 20, absent: 0 },
  { month: 'April', present: 17, absent: 3 },
  { month: 'May', present: 21, absent: 1 },
  { month: 'June', present: 15, absent: 5 },
];

const chartConfig = {
  present: {
    label: 'Present',
    color: 'hsl(var(--chart-2))',
  },
  absent: {
    label: 'Absent',
    color: 'hsl(var(--chart-5))',
  },
};

export default function AttendanceSummary() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <CheckCircle className="text-primary" />
          Attendance Summary
        </CardTitle>
        <CardDescription>Your attendance overview for the semester</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-3 gap-2 text-center">
            <div>
                <p className="text-2xl font-bold">95%</p>
                <p className="text-xs text-muted-foreground">Overall</p>
            </div>
            <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-muted-foreground">This Week</p>
            </div>
            <div>
                <p className="text-2xl font-bold text-destructive">80%</p>
                <p className="text-xs text-muted-foreground">This Month</p>
            </div>
        </div>
        <div>
          <ChartContainer config={chartConfig} className="h-[150px] w-full">
            <BarChart accessibilityLayer data={chartData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <Tooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="present" fill="var(--color-present)" radius={4} />
              <Bar dataKey="absent" fill="var(--color-absent)" radius={4} />
            </BarChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
