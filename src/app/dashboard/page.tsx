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

const dashboardCards = [
  { href: '/dashboard/profile', label: 'Profile', icon: User },
  { href: '/dashboard/attendance', label: 'Attendance', icon: CheckCircle },
  { href: '#', label: 'Homework', icon: BookOpen },
  { href: '/dashboard/assignments', label: 'Assignments', icon: FileText },
  { href: '#', label: 'Fee', icon: CreditCard },
  { href: '#', label: 'Transport', icon: Bus },
  { href: '#', label: 'Messages', icon: MessageSquare },
  { href: '#', label: 'Exam & Results', icon: BarChart2 },
  { href: '/dashboard/schedule-generator', label: 'Time Table', icon: Calendar },
];

const eventNotices = [
  {
    title: 'Annual Sports Day',
    date: '2024-09-15',
    description:
      'Get ready for a day of fun and competition. Registrations are now open.',
  },
  {
    title: 'Parent-Teacher Meeting',
    date: '2024-09-22',
    description:
      "Discuss your child's progress with their teachers. Please book a slot.",
  },
  {
    title: 'Science Fair',
    date: '2024-10-05',
    description:
      'Showcase your innovative science projects. Last date for submission is Sep 30.',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6">
      {/* Profile Card */}
      <Card className="flex items-center gap-4 p-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-xl font-bold font-headline">Alex Doe</h2>
          <p className="text-muted-foreground text-sm">Class: 10-B</p>
          <p className="text-muted-foreground text-sm">Mobile: +1 (555) 123-4567</p>
        </div>
      </Card>

      {/* Marquee / Notifications */}
      <Card className="bg-accent/50 p-3 overflow-hidden relative">
        <div className="flex animate-marquee whitespace-nowrap gap-6">
          <Megaphone className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium">
            School will be closed on Monday for a public holiday.
          </span>
          <Megaphone className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium">
            Fee submission deadline for the next quarter is approaching.
          </span>
        </div>
      </Card>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {dashboardCards.map((item) => (
          <Link href={item.href} key={item.label}>
            <Card className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl shadow-md hover:shadow-lg transition-all">
              <item.icon className="w-8 h-8 text-primary" />
              <p className="text-center text-sm sm:text-base font-semibold">{item.label}</p>
            </Card>
          </Link>
        ))}
      </div>

      {/* Event Notices */}
      <Card className="p-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <Bell className="text-primary" />
            Event Notices
          </CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Upcoming events and announcements
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {eventNotices.map((notice, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3 border rounded-lg hover:bg-primary/5 transition"
            >
              <div className="flex flex-col items-center justify-center bg-primary/10 text-primary p-3 rounded-lg min-w-[50px]">
                <span className="text-lg font-bold">
                  {new Date(notice.date).getDate()}
                </span>
                <span className="text-xs">
                  {new Date(notice.date).toLocaleString('default', { month: 'short' })}
                </span>
              </div>
              <div className="flex flex-col justify-center">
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
