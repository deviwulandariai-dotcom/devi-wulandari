'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import Sidebar from './Sidebar';
import { getInitials } from '@/lib/utils';
import { Profile } from '@/lib/types';

interface TopbarProps {
  profile: Profile | null;
}

function getBreadcrumb(pathname: string): string {
  if (pathname === '/dashboard') return 'Overview';
  if (pathname.startsWith('/dashboard/projects/new')) return 'Projects / Tambah Baru';
  if (pathname.includes('/dashboard/projects') && pathname.includes('/edit')) return 'Projects / Edit';
  if (pathname.startsWith('/dashboard/projects')) return 'Projects';
  if (pathname.startsWith('/dashboard/profile')) return 'Profile';
  return 'Dashboard';
}

export default function Topbar({ profile }: TopbarProps) {
  const pathname = usePathname();
  const breadcrumb = getBreadcrumb(pathname);

  return (
    <header className="h-16 border-b border-gray-100 bg-white px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Mobile Sidebar Toggle */}
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <Sidebar />
          </SheetContent>
        </Sheet>

        {/* Breadcrumb */}
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide">Dashboard</p>
          <h2 className="text-sm font-semibold text-gray-900">{breadcrumb}</h2>
        </div>
      </div>

      {/* User */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:block text-right">
          <p className="text-sm font-medium text-gray-900 leading-none">
            {profile?.full_name || 'Admin'}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">{profile?.email || ''}</p>
        </div>
        <Avatar className="w-9 h-9 border-2 border-blue-100">
          <AvatarImage src={profile?.avatar_url} />
          <AvatarFallback className="bg-blue-100 text-blue-700 text-sm font-semibold">
            {getInitials(profile?.full_name ?? 'AD')}
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
