import AttendanceSummary from '@/components/dashboard/attendance-summary';
import RecentNotifications from '@/components/dashboard/recent-notifications';
import UpcomingAssignments from '@/components/dashboard/upcoming-assignments';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function DashboardPage() {
  const welcomeImage = PlaceHolderImages.find(
    (img) => img.id === 'dashboard-welcome'
  );
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden shadow-lg">
        {welcomeImage && (
          <Image
            src={welcomeImage.imageUrl}
            alt={welcomeImage.description}
            fill
            className="object-cover"
            data-ai-hint={welcomeImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-6 md:p-8">
          <h2 className="text-white text-3xl md:text-4xl font-headline font-bold">
            Welcome back, Alex!
          </h2>
          <p className="text-white/80 mt-2">
            Here&apos;s your summary for today. Keep up the great work!
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AttendanceSummary />
        <UpcomingAssignments />
        <RecentNotifications />
      </div>
    </div>
  );
}
