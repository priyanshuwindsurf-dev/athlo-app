"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlayCircle, Calendar, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', icon: Home, href: '/home' },
    { name: 'Recorded', icon: PlayCircle, href: '/recorded' },
    { name: 'Routine', icon: Calendar, href: '/routine' },
    { name: 'Profile', icon: User, href: '/profile' },
  ];

  // Don't show nav on auth pages or onboarding
  const hideNav = pathname === '/' || pathname === '/onboarding' || pathname === '/login' || pathname === '/signup';
  if (hideNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-t border-border/40 pb-safe shadow-2xl">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center space-y-1 w-full transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary"
              )}
            >
              <item.icon className={cn("h-6 w-6", isActive && "stroke-[2.5px]")} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}