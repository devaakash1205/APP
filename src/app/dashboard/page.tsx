import {
  User,
  BookOpen,
  CheckCircle,
  Bus,
  MessageSquare,
  FileText,
  CreditCard,
  Calendar,
  BarChart2,
  Bell,
  Megaphone,
} from 'lucide-react';
import Link from 'next/link';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const dashboardCards = [
  {
    href: '/dashboard/profile',
    label: 'Profile',
    icon: User,
  },
  {
    href: '/dashboard/attendance',
    label: 'Attendance',
    icon: CheckCircle,
  },
  {
    href: '#',
    label: 'Homework',
    icon: BookOpen,
  },
  {
    href: '/dashboard/assignments',
    label: 'Assignments',
    icon: FileText,
  },
  {
    href: '#',
    label: 'Fee',
    icon: CreditCard,
  },
  {
    href: '#',
    label: 'Transport',
    icon: Bus,
  },
  {
    href: '#',
    label: 'Messages',
    icon: MessageSquare,
  },
  {
    href: '#',
    label: 'Exam & Results',
    icon: BarChart2,
  },
  {
    href: '/dashboard/schedule-generator',
    label: 'Time Table',
    icon: Calendar,
  },
];

const eventNotices = [
    {
        title: "Annual Sports Day",
        date: "2024-09-15",
        description: "Get ready for a day of fun and competition. Registrations are now open."
    },
    {
        title: "Parent-Teacher Meeting",
        date: "2024-09-22",
        description: "Discuss your child's progress with their teachers. Please book a slot."
    },
    {
        title: "Science Fair",
        date: "2024-10-05",
        description: "Showcase your innovative science projects. Last date for submission is Sep 30."
    }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardContent className="p-4 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-xl font-bold font-headline">Alex Doe</h2>
            <p className="text-muted-foreground">Class: 10-B</p>
            <p className="text-muted-foreground">Mobile: +1 (555) 123-4567</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-accent/50">
        <div className="relative flex overflow-x-hidden">
            <div className="py-2 animate-marquee whitespace-nowrap flex items-center">
                <Megaphone className="h-5 w-5 text-primary mx-4" />
                <span className="text-sm font-medium">
                    School will be closed on Monday for a public holiday.
                </span>
                <Megaphone className="h-5 w-5 text-primary mx-4" />
                <span className="text-sm font-medium">
                    Fee submission deadline for the next quarter is approaching.
                </span>
            </div>
            <div className="absolute top-0 py-2 animate-marquee2 whitespace-nowrap flex items-center">
                <Megaphone className="h-5 w-5 text-primary mx-4" />
                <span className="text-sm font-medium">
                    School will be closed on Monday for a public holiday.
                </span>
                <Megaphone className="h-5 w-5 text-primary mx-4" />
                <span className="text-sm font-medium">
                    Fee submission deadline for the next quarter is approaching.
                </span>
            </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {dashboardCards.map((item) => (
          <Link href={item.href} key={item.label}>
            <Card className="hover:bg-accent/50 hover:shadow-md transition-all h-full">
              <CardContent className="p-4 flex flex-col items-center justify-center text-center gap-2 aspect-square">
                <item.icon className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                <p className="font-semibold text-sm sm:text-base">{item.label}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bell className="text-primary"/>
                    Event Notices
                </CardTitle>
                <CardDescription>
                    Upcoming events and announcements.
                </CardDescription>
            </CardHeader>
            <CardContent>
            {eventNotices.map((notice, index) => (
                <div key={index} className="flex items-start gap-4 p-4 border-b last:border-b-0">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg flex flex-col items-center justify-center">
                        <span className="text-lg font-bold">{new Date(notice.date).getDate()}</span>
                        <span className="text-xs">{new Date(notice.date).toLocaleString('default', { month: 'short' })}</span>
                    </div>
                    <div>
                        <h3 className="font-semibold">{notice.title}</h3>
                        <p className="text-sm text-muted-foreground">{notice.description}</p>
                    </div>
                </div>
            ))}
            </CardContent>
        </Card>

    </div>
  );
}
