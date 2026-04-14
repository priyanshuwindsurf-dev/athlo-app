"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trophy, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(false);
  const router = useRouter();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/onboarding');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[45vh] w-full bg-primary overflow-hidden">
        <Image 
          src="https://picsum.photos/seed/stridehero/800/1200" 
          alt="Athlete" 
          fill 
          className="object-cover opacity-60 mix-blend-overlay"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-accent rounded-xl">
              <Trophy className="text-primary h-6 w-6" />
            </div>
            <h1 className="text-white text-3xl font-extrabold tracking-tight">StrideAcademy</h1>
          </div>
          <p className="text-white/80 text-lg">Master the track. Elevate your performance.</p>
        </div>
      </div>

      {/* Auth Section */}
      <div className="flex-1 bg-white rounded-t-[2.5rem] -mt-8 relative z-10 px-8 pt-10 pb-8 flex flex-col">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground">
            {isLogin ? 'Welcome Back!' : 'Start Your Journey'}
          </h2>
          <p className="text-muted-foreground mt-1">
            {isLogin ? 'Log in to continue your training' : 'Join the community of elite athletes'}
          </p>
        </div>

        <form onSubmit={handleAuth} className="space-y-4 flex-1">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required className="rounded-xl h-12 bg-secondary/50 border-none" />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="john@example.com" required className="rounded-xl h-12 bg-secondary/50 border-none" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" required className="rounded-xl h-12 bg-secondary/50 border-none" />
          </div>

          <Button type="submit" className="w-full h-14 rounded-2xl text-lg font-bold shadow-lg shadow-primary/25 mt-4">
            {isLogin ? 'Sign In' : 'Create Account'}
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-semibold text-sm hover:underline"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}