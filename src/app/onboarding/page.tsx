"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { Check, ChevronRight, Activity } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const nextStep = () => setStep(step + 1);
  const finish = () => router.push('/');

  return (
    <div className="min-h-screen flex flex-col p-6 bg-white">
      <div className="max-w-xl mx-auto w-full flex-1 flex flex-col">
        <div className="mb-8">
          <Progress value={(step / 2) * 100} className="h-1" />
        </div>

        {step === 1 ? (
          <div className="flex-1 flex flex-col">
            <div className="mb-8">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <Activity className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-black mb-1 uppercase tracking-tight">PICK YOUR SPORT</h2>
              <p className="text-muted-foreground text-sm font-medium">Select your primary discipline.</p>
            </div>

            <div className="flex-1 space-y-3">
              <button className="w-full p-4 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between group transition-all">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-primary rounded-xl flex items-center justify-center">
                    <Activity className="h-5 w-5 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="block font-black text-sm text-primary uppercase">Athletics</span>
                    <span className="text-[10px] text-primary/70 font-bold uppercase tracking-widest">Track & Field</span>
                  </div>
                </div>
                <Check className="h-5 w-5 text-primary" />
              </button>

              <div className="p-4 border border-border/50 rounded-2xl flex items-center justify-between opacity-30 grayscale pointer-events-none">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-secondary rounded-xl" />
                  <div className="text-left">
                    <span className="block font-black text-sm uppercase">Cricket</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">Coming Soon</span>
                    </div>
                </div>
              </div>
              <div className="p-5 border-2 border-border/50 rounded-2xl flex items-center justify-between opacity-40 grayscale pointer-events-none">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-border rounded-xl flex items-center justify-center" />
                  <div className="text-left">
                    <span className="block font-bold text-lg">FootBall</span>
                    <span className="text-sm">Coming Soon</span>
                  </div>
                </div>
              </div>
            </div>

            <Button onClick={nextStep} className="w-full h-12 rounded-xl text-sm font-black uppercase mt-6">
              Continue
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-black mb-1 uppercase tracking-tight">VITALS</h2>
              <p className="text-muted-foreground text-sm font-medium">Help us customize your Athlo experience.</p>
            </div>

            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="age" className="text-[10px] font-black uppercase tracking-widest">Age</Label>
                  <Input id="age" type="number" placeholder="20" className="rounded-lg h-10 bg-secondary/50 border-none px-3 text-sm font-bold" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[10px] font-black uppercase tracking-widest">Gender</Label>
                  <RadioGroup defaultValue="male" className="flex h-10 gap-3 items-center">
                    <div className="flex items-center space-x-1">
                      <RadioGroupItem value="male" id="male" className="h-3.5 w-3.5" />
                      <Label htmlFor="male" className="text-xs">Male</Label>
                    </div>
                    <div className="flex items-center space-x-1">
                      <RadioGroupItem value="female" id="female" className="h-3.5 w-3.5" />
                      <Label htmlFor="female" className="text-xs">Female</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4">
                {/* City Input */}
                <div className="flex-1 space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    placeholder="New York"
                    className="rounded-xl h-12 bg-secondary/50 border-none px-4"
                  />
                </div>

                {/* Pincode Input */}
                <div className="flex-1 space-y-2">
                  <Label htmlFor="pincode">Pincode</Label>
                  <Input
                    id="pincode"
                    placeholder="10001"
                    className="rounded-xl h-12 bg-secondary/50 border-none px-4"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" placeholder="175" className="rounded-xl h-12 bg-secondary/50 border-none px-4" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" placeholder="70" className="rounded-xl h-12 bg-secondary/50 border-none px-4" />
                </div>
              </div>
            </div>

            <Button onClick={finish} className="w-full h-12 rounded-xl text-sm font-black uppercase mt-6 shadow-lg shadow-primary/20">
              Get Started
              <Check className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
