"use client";

import { useState } from 'react';
import { User, Mail, Phone, Ruler, Weight, Award, Settings, ChevronRight, LogOut, Camera } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="bg-background min-h-screen">
      {/* Profile Header */}
      <div className="bg-primary pt-16 pb-12 px-8 rounded-b-[3rem] text-white relative">
        <div className="absolute top-8 right-8">
          <button className="p-2 bg-white/20 rounded-xl backdrop-blur-md">
            <Settings className="h-5 w-5" />
          </button>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-3xl border-4 border-white/20 overflow-hidden relative">
              <Image src="https://picsum.photos/seed/user1/200/200" alt="User" fill className="object-cover" />
            </div>
            <button className="absolute -bottom-2 -right-2 p-2 bg-accent rounded-xl text-primary border-2 border-primary">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div>
            <h1 className="text-2xl font-bold">John Doe</h1>
            <div className="flex items-center gap-1 mt-1">
              <Award className="h-4 w-4 text-accent" />
              <span className="text-white/80 text-sm font-medium">Athletics Trainee • Lvl 4</span>
            </div>
            <div className="mt-2 bg-white/20 inline-block px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
              Member since Jan 2024
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center">
            <div className="text-xl font-black">42%</div>
            <div className="text-[9px] font-medium text-white/60 uppercase">Progress</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center">
            <div className="text-xl font-black">12</div>
            <div className="text-[9px] font-medium text-white/60 uppercase">Videos</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center">
            <div className="text-xl font-black">3</div>
            <div className="text-[9px] font-medium text-white/60 uppercase">Streak</div>
          </div>
        </div>
      </div>

      <div className="p-6 pb-20 space-y-6">
        {/* Personal Details Section */}
        <section className="bg-white p-6 rounded-3xl shadow-sm border border-border/40">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Personal Details</h2>
            <button 
              onClick={() => setIsEditing(!isEditing)} 
              className="text-primary text-sm font-bold"
            >
              {isEditing ? 'Save' : 'Edit'}
            </button>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">
                <User className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Name</p>
                {isEditing ? <Input defaultValue="John Doe" className="h-8 mt-1 border-none bg-secondary" /> : <p className="font-semibold text-sm">John Doe</p>}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">
                <Phone className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Phone</p>
                {isEditing ? <Input defaultValue="+1 234 567 890" className="h-8 mt-1 border-none bg-secondary" /> : <p className="font-semibold text-sm">+1 234 567 890</p>}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">
                  <Ruler className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Height</p>
                  <p className="font-semibold text-sm">175 cm</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary">
                  <Weight className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Weight</p>
                  <p className="font-semibold text-sm">70 kg</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menu Section */}
        <section className="bg-white rounded-3xl shadow-sm border border-border/40 overflow-hidden">
          <button className="w-full flex items-center justify-between p-5 border-b border-border/40 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-bold text-sm">My Achievements</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>
          
          <button className="w-full flex items-center justify-between p-5 border-b border-border/40 hover:bg-secondary/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                <Calendar className="h-5 w-5" />
              </div>
              <span className="font-bold text-sm">Training History</span>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-5 hover:bg-destructive/5 text-destructive transition-colors">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-destructive/10 rounded-lg">
                <LogOut className="h-5 w-5" />
              </div>
              <span className="font-bold text-sm">Log Out</span>
            </div>
          </button>
        </section>

        <p className="text-center text-[10px] text-muted-foreground font-medium uppercase tracking-[0.2em]">StrideAcademy v1.0.0-mvp</p>
      </div>
    </div>
  );
}