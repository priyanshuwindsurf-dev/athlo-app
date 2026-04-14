
"use client";

import { useState } from 'react';
import { User, Mail, Phone, Ruler, Weight, Award, Settings, ChevronRight, LogOut, Camera, Calendar, Star, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // Logic for logout would go here
    router.push('/login');
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto p-0 md:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Profile Sidebar/Header */}
          <div className="lg:col-span-4">
            <div className="bg-primary pt-16 pb-12 px-8 rounded-b-[3rem] md:rounded-[3rem] text-white relative shadow-2xl shadow-primary/30">
              <div className="absolute top-8 right-8">
                <button className="p-3 bg-white/20 rounded-2xl backdrop-blur-md hover:bg-white/30 transition-colors">
                  <Settings className="h-5 w-5" />
                </button>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="h-32 w-32 rounded-[2.5rem] border-4 border-white/20 overflow-hidden relative shadow-2xl rotate-[-5deg]">
                    <Image src="https://picsum.photos/seed/user1/400/400" alt="User" fill className="object-cover" />
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-3 bg-accent rounded-2xl text-primary border-4 border-primary shadow-xl">
                    <Camera className="h-5 w-5" />
                  </button>
                </div>
                
                <h1 className="text-3xl font-black uppercase tracking-tighter">John Doe</h1>
                <div className="flex items-center gap-2 mt-2 bg-white/10 px-4 py-1 rounded-full backdrop-blur-md">
                  <Award className="h-4 w-4 text-accent" />
                  <span className="text-white font-black text-[10px] uppercase tracking-[0.2em]">Athletics Trainee • Lvl 4</span>
                </div>
                
                <div className="mt-10 w-full grid grid-cols-3 gap-3">
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-[2rem] text-center border border-white/10">
                    <div className="text-2xl font-black">42%</div>
                    <div className="text-[8px] font-black text-white/60 uppercase tracking-widest mt-1">Growth</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-[2rem] text-center border border-white/10">
                    <div className="text-2xl font-black">12</div>
                    <div className="text-[8px] font-black text-white/60 uppercase tracking-widest mt-1">Drills</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-4 rounded-[2rem] text-center border border-white/10">
                    <div className="text-2xl font-black">3</div>
                    <div className="text-[8px] font-black text-white/60 uppercase tracking-widest mt-1">Streak</div>
                  </div>
                </div>
              </div>

              <div className="mt-10 space-y-4">
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl">
                  <Star className="h-5 w-5 text-accent" />
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Next Achievement</p>
                    <p className="text-xs font-bold">Speed Demon (10 Sprints)</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Account Status</p>
                    <p className="text-xs font-bold">Pro Member Verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Actions */}
          <div className="lg:col-span-8 p-6 md:p-0 space-y-8">
            <section className="bg-white p-10 rounded-[3rem] shadow-sm border border-border/40">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-black uppercase tracking-tighter">Identity <span className="text-primary">& Vitals</span></h2>
                <button 
                  onClick={() => setIsEditing(!isEditing)} 
                  className="bg-secondary px-6 py-2 rounded-xl text-primary text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                >
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-5 group">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <User className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mb-1">Full Name</p>
                      {isEditing ? <Input defaultValue="John Doe" className="h-10 border-none bg-secondary rounded-xl font-bold" /> : <p className="font-black text-lg tracking-tight">John Doe</p>}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 group">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mb-1">Contact</p>
                      {isEditing ? <Input defaultValue="+1 234 567 890" className="h-10 border-none bg-secondary rounded-xl font-bold" /> : <p className="font-black text-lg tracking-tight">+1 234 567 890</p>}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                   <div className="flex items-center gap-5 group">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Ruler className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mb-1">Height</p>
                      {isEditing ? <Input defaultValue="175" className="h-10 border-none bg-secondary rounded-xl font-bold" /> : <p className="font-black text-lg tracking-tight">175 <span className="text-xs text-muted-foreground">cm</span></p>}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 group">
                    <div className="h-14 w-14 rounded-2xl bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                      <Weight className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mb-1">Weight</p>
                      {isEditing ? <Input defaultValue="70" className="h-10 border-none bg-secondary rounded-xl font-bold" /> : <p className="font-black text-lg tracking-tight">70 <span className="text-xs text-muted-foreground">kg</span></p>}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-[3rem] shadow-sm border border-border/40 overflow-hidden divide-y divide-border/40">
              <button className="w-full flex items-center justify-between p-8 hover:bg-secondary/20 transition-all group">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <span className="font-black text-lg block uppercase tracking-tighter">Achievements</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">3 Unlocked • 8 Total</span>
                  </div>
                </div>
                <ChevronRight className="h-6 w-6 text-muted-foreground" />
              </button>
              
              <button className="w-full flex items-center justify-between p-8 hover:bg-secondary/20 transition-all group">
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div className="text-left">
                    <span className="font-black text-lg block uppercase tracking-tighter">Training History</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">View all previous logs</span>
                  </div>
                </div>
                <ChevronRight className="h-6 w-6 text-muted-foreground" />
              </button>

              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-8 hover:bg-destructive/5 text-destructive transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 bg-destructive/10 rounded-2xl group-hover:scale-110 transition-transform">
                    <LogOut className="h-6 w-6" />
                  </div>
                  <span className="font-black text-lg uppercase tracking-tighter">End Session & Log Out</span>
                </div>
              </button>
            </section>

            <div className="flex flex-col items-center gap-4 pt-4">
               <div className="flex gap-4">
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">Privacy</p>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">Terms</p>
                  <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">Support</p>
               </div>
               <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] opacity-40">StrideAcademy v1.0.0-PRO</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
