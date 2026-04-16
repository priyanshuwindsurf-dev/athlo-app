"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trophy, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SignupPage() {
  const router = useRouter();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/onboarding');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col md:flex-row-reverse items-stretch bg-white rounded-3xl overflow-hidden shadow-xl border border-border/40">
        
        {/* Visual Side */}
        <div className="hidden md:flex md:w-5/12 relative overflow-hidden bg-primary items-center justify-center p-8">
           <Image 
            src="https://picsum.photos/seed/signuphero/800/1200" 
            alt="Athlete Running" 
            fill 
            className="object-cover opacity-40 mix-blend-overlay"
            priority
          />
          <div className="relative z-10 text-white max-w-xs text-center">
            <div className="p-3 bg-accent rounded-2xl w-fit mx-auto mb-6 shadow-xl shadow-accent/20">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-4">JOIN <span className="text-accent">ATHLO.</span></h1>
            <p className="text-sm font-medium text-white/80">Start your transformation with data-driven coaching and routines.</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex-1 flex flex-col justify-center px-6 md:px-12 py-10">
          <div className="mb-8">
            <div className="md:hidden flex items-center gap-2 mb-4">
               <div className="p-1.5 bg-primary rounded-lg">
                 <Trophy className="h-5 w-5 text-white" />
               </div>
               <span className="font-black text-xl italic text-primary uppercase tracking-wider">ATHLO</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase tracking-tighter mb-1">Create Account</h2>
            <p className="text-muted-foreground text-xs font-medium">Begin your professional training journey.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="font-black uppercase tracking-widest text-[9px] text-muted-foreground">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="rounded-xl h-12 bg-secondary/50 border-none px-4 text-sm font-bold" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email" className="font-black uppercase tracking-widest text-[9px] text-muted-foreground">Email</Label>
              <Input id="email" type="email" placeholder="john@athlo.com" required className="rounded-xl h-12 bg-secondary/50 border-none px-4 text-sm font-bold" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="font-black uppercase tracking-widest text-[9px] text-muted-foreground">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" required className="rounded-xl h-12 bg-secondary/50 border-none px-4 text-sm font-bold" />
            </div>

            <Button type="submit" className="w-full h-12 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all hover:scale-[1.01]">
              Start Journey
              <ChevronRight className="ml-1.5 h-4 w-4" />
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs font-bold text-muted-foreground">
              Already a member?{" "}
              <Link href="/login" className="text-primary font-black hover:underline uppercase tracking-tighter">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
