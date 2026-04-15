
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
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col md:flex-row-reverse items-stretch bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-border/40">
        
        {/* Visual Side */}
        <div className="hidden md:flex md:w-1/2 relative overflow-hidden bg-primary items-center justify-center p-12">
           <Image 
            src="https://picsum.photos/seed/signuphero/800/1200" 
            alt="Athlete Running" 
            fill 
            className="object-cover opacity-40 mix-blend-overlay"
            priority
          />
          <div className="relative z-10 text-white max-w-md">
            <div className="p-4 bg-accent rounded-[2rem] w-fit mb-8 shadow-2xl shadow-accent/20">
              <Trophy className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-5xl font-black uppercase tracking-tighter leading-none mb-6">Join the <span className="text-accent">Elite.</span></h1>
            <p className="text-xl font-medium text-white/80">Start your transformation with data-driven coaching and routines.</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="flex-1 flex flex-col justify-center px-8 md:px-20 py-12 md:rounded-l-[3rem]">
          <div className="mb-10">
            <div className="md:hidden flex items-center gap-3 mb-6">
               <div className="p-2 bg-primary rounded-xl">
                 <Trophy className="h-6 w-6 text-white" />
               </div>
               <span className="font-black text-2xl italic text-primary uppercase tracking-wider">STRIDE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-foreground uppercase tracking-tighter mb-2">Create Account</h2>
            <p className="text-muted-foreground font-medium">Begin your professional athletics training.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="rounded-2xl h-14 bg-secondary/50 border-none px-6 font-bold" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Email Address</Label>
              <Input id="email" type="email" placeholder="john@example.com" required className="rounded-2xl h-14 bg-secondary/50 border-none px-6 font-bold" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-black uppercase tracking-widest text-[10px] text-muted-foreground">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" required className="rounded-2xl h-14 bg-secondary/50 border-none px-6 font-bold" />
            </div>

            <Button type="submit" className="w-full h-16 rounded-2xl text-lg font-black uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-[0.98]">
              Start Journey
              <ChevronRight className="ml-2 h-6 w-6" />
            </Button>
          </form>

          <div className="mt-12 text-center">
            <p className="text-sm font-bold text-muted-foreground">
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
