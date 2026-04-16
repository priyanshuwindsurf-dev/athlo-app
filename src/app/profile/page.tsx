"use client";

import { useState } from 'react';
import { User, Phone, Ruler, Weight, Award, Settings, ChevronRight, LogOut, Camera,Calendar, Star, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto p-0 md:p-6 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          
          {/* Profile Sidebar/Header */}
          <div className="lg:col-span-4">
            <div className="bg-primary pt-10 pb-8 px-6 rounded-b-3xl md:rounded-3xl text-white relative shadow-xl shadow-primary/20">
              <div className="absolute top-4 right-4">
                <button className="p-2 bg-white/10 rounded-xl backdrop-blur-md hover:bg-white/20 transition-colors">
                  <Settings className="h-4 w-4" />
                </button>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                  <div className="h-24 w-24 rounded-2xl border-4 border-white/10 overflow-hidden relative shadow-lg rotate-[-3deg]">
                    <Image src="https://picsum.photos/seed/user1/400/400" alt="User" fill className="object-cover" />
                  </div>
                  <button className="absolute -bottom-1 -right-1 p-2 bg-accent rounded-xl text-primary border-2 border-primary shadow-lg">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                
                <h1 className="text-xl font-black uppercase tracking-tight">John Doe</h1>
                <div className="flex items-center gap-1.5 mt-1.5 bg-white/10 px-3 py-0.5 rounded-full backdrop-blur-md">
                  <Award className="h-3 w-3 text-accent" />
                  <span className="text-white font-black text-[8px] uppercase tracking-widest">ATHLO Trainee • Lvl 4</span>
                </div>
                
                <div className="mt-6 w-full grid grid-cols-3 gap-2">
                  <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center border border-white/10">
                    <div className="text-lg font-black">42%</div>
                    <div className="text-[7px] font-black text-white/50 uppercase tracking-widest mt-0.5">Growth</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center border border-white/10">
                    <div className="text-lg font-black">12</div>
                    <div className="text-[7px] font-black text-white/50 uppercase tracking-widest mt-0.5">Drills</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl text-center border border-white/10">
                    <div className="text-lg font-black">3</div>
                    <div className="text-[7px] font-black text-white/50 uppercase tracking-widest mt-0.5">Streak</div></div>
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
          <div className="lg:col-span-8 px-4 md:px-0 space-y-6">
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-border/40">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-black uppercase tracking-tight">Vitals <span className="text-primary">& ID</span></h2>
                <button 
                  onClick={() => setIsEditing(!isEditing)} 
                  className="bg-secondary px-4 py-1.5 rounded-lg text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                >
                  {isEditing ? 'Save' : 'Edit'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 group">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary transition-colors">
                      <User className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Name</p>
                      {isEditing ? <Input defaultValue="John Doe" className="h-8 border-none bg-secondary rounded-lg font-bold text-sm" /> : <p className="font-bold text-sm">John Doe</p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary transition-colors">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Phone</p>
                      {isEditing ? <Input defaultValue="+1 234 567 890" className="h-8 border-none bg-secondary rounded-lg font-bold text-sm" /> : <p className="font-bold text-sm">+1 234 567 890</p>}
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex items-center gap-4 group">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary transition-colors">
                      <Ruler className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Height</p>
                      {isEditing ? <Input defaultValue="175" className="h-8 border-none bg-secondary rounded-lg font-bold text-sm" /> : <p className="font-bold text-sm">175 <span className="text-[10px] text-muted-foreground uppercase">cm</span></p>}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center text-primary transition-colors">
                      <Weight className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-[8px] text-muted-foreground uppercase font-black tracking-widest mb-0.5">Weight</p>
                      {isEditing ? <Input defaultValue="70" className="h-8 border-none bg-secondary rounded-lg font-bold text-sm" /> : <p className="font-bold text-sm">70 <span className="text-[10px] text-muted-foreground uppercase">kg</span></p>}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-3xl shadow-sm border border-border/40 overflow-hidden divide-y divide-border/40">
              <button className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-secondary/20 transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-105 transition-transform">
                    <Award className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <span className="font-black text-sm block uppercase tracking-tight">Achievements</span>
                    <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">3 Unlocked • 8 Total</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              
              <button className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-secondary/20 transition-all group">
                <div className="flex items-center gap-6">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <span className="font-black text-sm block uppercase tracking-tighter">Training History</span>
                    <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">View all previous logs</span>
                  </div>
                </div>
                <ChevronRight className="h-6 w-6 text-muted-foreground" />
              </button>
              
              <button 
                onClick={handleLogout}
                className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-destructive/5 text-destructive transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-destructive/10 rounded-xl group-hover:scale-105 transition-transform">
                    <LogOut className="h-5 w-5" />
                  </div>
                  <span className="font-black text-sm uppercase tracking-tight">Log Out</span>
                </div>
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
