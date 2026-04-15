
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
    <div className="min-h-screen flex flex-col p-8 bg-white">
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col">
        <div className="mb-12">
          <Progress value={(step / 2) * 100} className="h-1.5" />
        </div>

        {step === 1 ? (
          <div className="flex-1 flex flex-col">
            <div className="mb-10">
              <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Activity className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-3">Pick Your Sport</h2>
              <p className="text-muted-foreground text-lg">Select the discipline you want to master.</p>
            </div>

            <div className="flex-1 space-y-4">
              <button className="w-full p-5 border-2 border-primary bg-primary/5 rounded-2xl flex items-center justify-between group transition-all">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary rounded-xl flex items-center justify-center">
                    <Activity className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="block font-bold text-lg text-primary">Athletics</span>
                    <span className="text-sm text-primary/70">Track & Field Excellence</span>
                  </div>
                </div>
                <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              </button>

              <div className="p-5 border-2 border-border/50 rounded-2xl flex items-center justify-between opacity-40 grayscale pointer-events-none">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-border rounded-xl flex items-center justify-center" />
                  <div className="text-left">
                    <span className="block font-bold text-lg">Cricket</span>
                    <span className="text-sm">Coming Soon</span>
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

            <Button onClick={nextStep} className="w-full h-14 rounded-2xl text-lg font-bold mt-8">
              Continue
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold mb-3">A Bit About You</h2>
              <p className="text-muted-foreground text-lg">Help us customize your training experience.</p>
            </div>

            <div className="flex-1 space-y-6 overflow-y-auto no-scrollbar pb-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" placeholder="20" className="rounded-xl h-12 bg-secondary/50 border-none px-4" />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <RadioGroup defaultValue="male" className="flex h-12 gap-4 items-center">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male">Male</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female">Female</Label>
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

            <Button onClick={finish} className="w-full h-14 rounded-2xl text-lg font-bold mt-4 shadow-lg shadow-primary/25">
              Get Started
              <Check className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
