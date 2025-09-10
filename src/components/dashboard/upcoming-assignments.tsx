import { BookOpen } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const assignments = [
  {
    subject: 'Mathematics',
    title: 'Algebra II Homework',
    dueDate: '2024-08-15',
    avatar: '/math.png',
  },
  {
    subject: 'History',
    title: 'Essay on World War II',
    dueDate: '2024-08-18',
    avatar: '/history.png',
  },
  {
    subject: 'Science',
    title: 'Biology Lab Report',
    dueDate: '2024-08-20',
    avatar: '/science.png',
  },
];

export default function UpcomingAssignments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BookOpen className="text-primary" />
          Upcoming Assignments
        </CardTitle>
        <CardDescription>You have 3 assignments due soon.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {assignments.map((assignment, index) => (
          <div className="flex items-center gap-4" key={index}>
            <Avatar className="hidden h-9 w-9 sm:flex">
              <AvatarFallback>{assignment.subject.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="text-sm font-medium leading-none">
                {assignment.title}
              </p>
              <p className="text-sm text-muted-foreground">
                {assignment.subject}
              </p>
            </div>
            <div className="ml-auto font-medium">
              Due {new Date(assignment.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
