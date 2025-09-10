'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  CalendarCog,
  BookOpen,
  CheckCircle,
  Settings,
  LifeBuoy,
  LogOut,
  User,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const CampusConnectLogo = () => (
  <svg viewBox="0 0 100 100" className="h-8 w-8 text-primary">
    <path
      fill="currentColor"
      d="M50,5A10,10,0,0,0,40,15V40H15A10,10,0,0,0,5,50V50A10,10,0,0,0,15,60H40V85A10,10,0,0,0,50,95H50A10,10,0,0,0,60,85V60H85A10,10,0,0,0,95,50V50A10,10,0,0,0,85,40H60V15A10,10,0,0,0,50,5Z"
    >
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="0 50 50"
        to="360 50 50"
        dur="10s"
        repeatCount="indefinite"
      />
    </path>
  </svg>
);


const menuItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/dashboard/schedule-generator',
    label: 'AI Schedule Generator',
    icon: CalendarCog,
  },
  {
    href: '/dashboard/assignments',
    label: 'Assignments',
    icon: BookOpen,
  },
  {
    href: '/dashboard/attendance',
    label: 'Attendance',
    icon: CheckCircle,
  },
];

const bottomMenuItems = [
    {
      href: '/dashboard/profile',
      label: 'Settings',
      icon: Settings,
    },
    {
      href: '#',
      label: 'Help',
      icon: LifeBuoy,
    },
  ];

export default function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <CampusConnectLogo />
          <span className="font-headline text-lg font-semibold">
            CampusConnect
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent className="flex-grow">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
      <SidebarMenu>
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={isActive(item.href)}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
