"use client";

import { ROUTINE_7_DAY, ROADMAP, DIET_PLAN } from '@/app/lib/mock-data';
import { Flame, CheckCircle, ChevronRight, Apple, Zap, Trophy, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function RoutinePage() {
  const currentDay = ROUTINE_7_DAY.find(d => d.status === 'current');

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <header className="py-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight">TRAINING <span className="text-primary">ROUTINE</span></h1>
            <p className="text-muted-foreground text-xs font-medium">Consistency is key to performance.</p>
          </div>
          <div className="bg-primary text-white p-2.5 px-4 rounded-2xl flex items-center gap-3 shadow-md">
            <Flame className="h-4 w-4 text-accent fill-accent" />
            <div className="text-left">
              <p className="text-sm font-black leading-none">3 DAYS</p>
              <p className="text-[7px] font-black uppercase tracking-widest text-white/60">STREAK</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 mt-4">
          {/* Left Column */}
          <div className="xl:col-span-4 space-y-6">
            {currentDay && (
              <section className="bg-primary text-white p-6 rounded-3xl shadow-xl shadow-primary/10 relative overflow-hidden group">
                <Zap className="absolute -top-6 -right-6 opacity-10 h-32 w-32 group-hover:scale-110 transition-transform" />
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-accent text-primary text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-sm">ACTIVE</span>
                    <span className="text-white/60 text-[10px] font-bold uppercase">{currentDay.day} • {currentDay.title}</span>
                  </div>
                  <h2 className="text-xl font-black mb-6 leading-tight uppercase tracking-tight">CRUSH TODAY&apos;S <br/>SESSION</h2>
                  
                  <div className="space-y-2.5 mb-8">
                    {currentDay.tasks.slice(0, 3).map((task, i) => (
                      <div key={i} className="flex items-center gap-2.5">
                        <div className="h-4 w-4 rounded-full border border-white/40 flex items-center justify-center shrink-0">
                          <div className="h-1.5 w-1.5 bg-accent rounded-full" />
                        </div>
                        <span className="text-[11px] font-bold tracking-tight text-white/90 truncate">{task}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-accent text-primary font-black uppercase tracking-widest text-xs py-3 rounded-xl shadow-md hover:scale-[1.02] transition-all">
                    Start
                  </button>
                </div>
              </section>
            )}

            <div className="bg-white p-6 rounded-3xl border border-border/40 shadow-sm">
               <div className="flex items-center gap-2 mb-4">
                 <TrendingUp className="h-4 w-4 text-primary" />
                 <h3 className="text-sm font-black uppercase tracking-tight">Progress</h3>
               </div>
               <div className="space-y-3">
                 <div className="flex justify-between font-black text-[10px] uppercase tracking-widest">
                   <span>Level 4</span>
                   <span className="text-primary">42%</span>
                 </div>
                 <Progress value={42} className="h-1.5 rounded-full bg-secondary" />
               </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="xl:col-span-8">
            <Tabs defaultValue="routine" className="w-full">
              <TabsList className="w-full h-11 rounded-xl bg-white border border-border/40 p-1 mb-6 shadow-sm flex">
                <TabsTrigger value="routine" className="flex-1 rounded-lg h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-[9px] md:text-xs">Plan</TabsTrigger>
                <TabsTrigger value="roadmap" className="flex-1 rounded-lg h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-[9px] md:text-xs">Path</TabsTrigger>
                <TabsTrigger value="diet" className="flex-1 rounded-lg h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-[9px] md:text-xs">Fuel</TabsTrigger>
              </TabsList>

              <TabsContent value="routine" className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ROUTINE_7_DAY.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={cn(
                      "p-4 rounded-2xl flex items-center justify-between border transition-all",
                      item.status === 'completed' ? "bg-white/50 border-primary/10 grayscale opacity-50" : 
                      item.status === 'current' ? "bg-white border-primary shadow-md" : "bg-white border-border/40"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center font-black text-sm rotate-[-3deg]",
                        item.status === 'completed' ? "bg-primary text-white" : 
                        item.status === 'current' ? "bg-accent text-primary" : "bg-secondary text-muted-foreground"
                      )}>
                        {item.day}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-black text-xs uppercase tracking-tight truncate w-32">{item.title}</h3>
                        <p className="text-[8px] text-muted-foreground font-black uppercase tracking-widest">{item.tasks.length} Laps</p>
                      </div>
                    </div>
                    {item.status === 'completed' ? <CheckCircle className="text-primary h-5 w-5 shrink-0" /> : <ChevronRight className="text-muted-foreground h-4 w-4 shrink-0" />}
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="roadmap" className="bg-white p-6 rounded-3xl border border-border/40 shadow-sm">
                <h3 className="text-lg font-black mb-6 uppercase tracking-tight">ATHLO <span className="text-primary">MASTER</span> PATH</h3>
                <div className="space-y-8">
                  {ROADMAP.map((phase, idx) => (
                    <div key={idx} className="relative group flex gap-5">
                      <div className={cn(
                        "h-10 w-10 rounded-xl flex items-center justify-center shrink-0 z-10 shadow-md",
                        phase.progress === 100 ? "bg-primary text-white" : "bg-secondary text-muted-foreground"
                      )}>
                        {phase.progress === 100 ? <Trophy className="h-5 w-5" /> : <span className="text-sm font-black">{idx + 1}</span>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1.5">
                          <h4 className="font-black text-xs uppercase tracking-tight">{phase.phase}</h4>
                          <span className="text-[10px] font-black text-primary">{phase.progress}%</span>
                        </div>
                        <Progress value={phase.progress} className="h-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="diet" className="space-y-4">
                <div className="bg-white p-6 rounded-3xl border border-border/40 shadow-sm">
                  <h3 className="text-lg font-black mb-6 uppercase tracking-tight">ELITE FUEL</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(DIET_PLAN).map(([meal, desc]) => (
                      <div key={meal} className="flex gap-4 items-center group">
                        <div className="w-16 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0 border border-border/20">
                          <span className="text-[8px] text-[10px] font-black uppercase tracking-widest">{meal}</span>
                        </div>
                        <p className="text-[10px] md:text-[12px] font-bold text-foreground/80 leading-relaxed truncate">{desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-accent text-primary p-8 rounded-[3rem] shadow-xl shadow-accent/20">
                  <h3 className="font-black text-xl uppercase tracking-tighter mb-4">Pro Recovery Protocol</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="flex items-center gap-3 font-black text-xs uppercase tracking-widest"><CheckCircle className="h-5 w-5 fill-primary text-accent shrink-0" /> 8h Deep Sleep</div>
                    <div className="flex items-center gap-3 font-black text-xs uppercase tracking-widest"><CheckCircle className="h-5 w-5 fill-primary text-accent shrink-0" /> 3L Hydration</div>
                    <div className="flex items-center gap-3 font-black text-xs uppercase tracking-widest"><CheckCircle className="h-5 w-5 fill-primary text-accent shrink-0" /> Foam Rolling</div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
