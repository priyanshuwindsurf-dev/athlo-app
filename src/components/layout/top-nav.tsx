"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlayCircle, Calendar, User, Trophy, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function TopNav() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Vault', icon: PlayCircle, href: '/recorded' },
    { name: 'Routine', icon: Calendar, href: '/routine' },
    { name: 'Profile', icon: User, href: '/profile' },
  ];

  const hideNav = pathname === '/onboarding' || pathname === '/login' || pathname === '/signup';
  if (hideNav) return null;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 border-b border-border/40 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-3 md:px-6 h-14 md:h-16 flex items-center justify-between">
        
        {/* Logo / Web Name */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <div className="p-1 md:p-1.5 bg-primary rounded-lg group-hover:bg-accent transition-all duration-300 rotate-[-5deg] group-hover:rotate-0 shadow-md shadow-primary/20">
            <Trophy className="h-4 w-4  md:h-6 md:w-6 text-white group-hover:text-primary transition-colors" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-base md:text-lg italic text-primary uppercase tracking-tight leading-none">ATHLO</span>
          </div>
        </Link>

        {/* Desktop Search */}
        <div className="hidden md:flex flex-1 max-w-sm mx-6">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input 
              placeholder="Search drills, routines..." 
              className="w-full pl-9 pr-4 h-8 bg-secondary/50 border-none rounded-full text-xs focus:ring-1 focus:ring-primary/20 outline-none"
            />
          </div>
        </div>

        {/* Mobile Icons (Search + Profile) */}
        <div className="flex md:hidden items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
            <Search className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Link href="/profile">
            <div className="h-7 w-7 rounded-lg bg-secondary overflow-hidden border border-border/40">
              <img src="https://picsum.photos/seed/user1/100/100" alt="Profile" className="object-cover w-full h-full" />
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold transition-all duration-200",
                  isActive ? "text-primary bg-primary/5" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                <item.icon className={cn("h-3.5 w-3.5", isActive && "stroke-[2.5px]")} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Profile Info */}
        <div className="hidden md:flex ml-4 items-center gap-3 border-l pl-4 border-border/60">
          <Link href="/profile" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="text-right hidden xl:block">
              <p className="text-sm font-bold leading-none">John Doe</p>
              <p className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5">Trainee</p>
            </div>
            <div className="h-8 w-8 rounded-xl bg-secondary overflow-hidden border-2 border-white shadow-sm ring-1 ring-border/40">
               <img src="https://picsum.photos/seed/user1/100/100" alt="Profile" className="object-cover w-full h-full" />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
