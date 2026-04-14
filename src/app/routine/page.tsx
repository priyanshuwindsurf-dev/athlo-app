"use client";

import { ROUTINE_7_DAY, ROADMAP, DIET_PLAN } from '@/app/lib/mock-data';
import { Calendar, Flame, CheckCircle, ChevronRight, Apple, Zap, Trophy, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function RoutinePage() {
  const currentDay = ROUTINE_7_DAY.find(d => d.status === 'current');

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto p-6 md:p-12">
        <header className="pt-8 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">Training <span className="text-primary">Routine</span></h1>
            <p className="text-muted-foreground font-medium text-lg">Consistency is the bridge between goals and accomplishment.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-primary text-white p-4 px-6 rounded-[2rem] flex items-center gap-4 shadow-xl shadow-primary/20">
              <div className="bg-white/20 p-2 rounded-xl">
                <Flame className="h-6 w-6 text-accent fill-accent" />
              </div>
              <div className="text-left">
                <p className="text-xl font-black leading-none">3 DAYS</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/60">Active Streak</p>
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          {/* Left Column: Today's Highlight & Roadmap */}
          <div className="xl:col-span-4 space-y-8">
            {currentDay && (
              <section className="bg-primary text-white p-8 rounded-[3rem] shadow-2xl shadow-primary/20 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                  <Zap className="h-48 w-48" />
                </div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="bg-accent text-primary text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg shadow-accent/20">Active Session</span>
                    <span className="text-white/60 text-sm font-bold">{currentDay.day} • {currentDay.title}</span>
                  </div>
                  <h2 className="text-3xl font-black mb-8 leading-tight">Crush Today&apos;s <br/>Performance Drills</h2>
                  
                  <div className="space-y-4 mb-10">
                    {currentDay.tasks.map((task, i) => (
                      <div key={i} className="flex items-center gap-4 group/task">
                        <div className="h-6 w-6 rounded-full border-2 border-white/20 flex items-center justify-center shrink-0 group-hover/task:border-accent transition-colors">
                          <div className="h-2 w-2 bg-accent rounded-full scale-0 group-hover/task:scale-100 transition-transform" />
                        </div>
                        <span className="text-sm font-bold tracking-tight text-white/90">{task}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-accent text-primary font-black uppercase tracking-widest py-4 rounded-2xl shadow-xl shadow-accent/30 hover:scale-[1.02] active:scale-[0.98] transition-all">
                    Start Session
                  </button>
                </div>
              </section>
            )}

            <div className="bg-white p-8 rounded-[3rem] border border-border/40 shadow-sm">
               <div className="flex items-center gap-3 mb-6">
                 <TrendingUp className="h-6 w-6 text-primary" />
                 <h3 className="text-xl font-black uppercase tracking-tighter">Overall Progress</h3>
               </div>
               <div className="space-y-4">
                 <div className="flex justify-between font-black text-sm uppercase tracking-widest">
                   <span>Athletics Level 4</span>
                   <span className="text-primary">42%</span>
                 </div>
                 <Progress value={42} className="h-3 rounded-full bg-secondary" />
                 <p className="text-[10px] text-muted-foreground font-bold italic text-center mt-4 uppercase tracking-[0.2em]">Next Milestone: Phase 2 Speed</p>
               </div>
            </div>
          </div>

          {/* Right Column: Interactive Tabs */}
          <div className="xl:col-span-8">
            <Tabs defaultValue="routine" className="w-full">
              <TabsList className="w-full h-16 rounded-[2rem] bg-white border border-border/40 p-2 mb-10 shadow-sm flex overflow-x-auto no-scrollbar">
                <TabsTrigger value="routine" className="flex-1 rounded-[1.5rem] h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-xs">7 Day Plan</TabsTrigger>
                <TabsTrigger value="roadmap" className="flex-1 rounded-[1.5rem] h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-xs">Roadmap</TabsTrigger>
                <TabsTrigger value="diet" className="flex-1 rounded-[1.5rem] h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all font-black uppercase tracking-widest text-xs">Nutrition</TabsTrigger>
              </TabsList>

              <TabsContent value="routine" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ROUTINE_7_DAY.map((item, idx) => (
                  <div 
                    key={idx} 
                    className={cn(
                      "p-6 rounded-[2.5rem] flex items-center justify-between border transition-all duration-300",
                      item.status === 'completed' ? "bg-white/50 border-primary/10 grayscale opacity-60" : 
                      item.status === 'current' ? "bg-white border-primary shadow-xl ring-2 ring-primary/5" : "bg-white border-border/40 hover:border-primary/40"
                    )}
                  >
                    <div className="flex items-center gap-5">
                      <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-lg rotate-[-5deg]",
                        item.status === 'completed' ? "bg-primary text-white" : 
                        item.status === 'current' ? "bg-accent text-primary" : "bg-secondary text-muted-foreground"
                      )}>
                        {item.day}
                      </div>
                      <div>
                        <h3 className="font-black text-base uppercase tracking-tight">{item.title}</h3>
                        <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">{item.tasks.length} Sessions</p>
                      </div>
                    </div>
                    {item.status === 'completed' ? (
                      <CheckCircle className="text-primary h-8 w-8" />
                    ) : (
                      <ChevronRight className="text-muted-foreground h-6 w-6" />
                    )}
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="roadmap" className="bg-white p-10 rounded-[3rem] border border-border/40 shadow-sm">
                <h3 className="text-2xl font-black mb-8 uppercase tracking-tighter">Athletics <span className="text-primary">Mastery</span> Path</h3>
                <div className="space-y-12">
                  {ROADMAP.map((phase, idx) => (
                    <div key={idx} className="relative group">
                      {idx !== ROADMAP.length - 1 && (
                        <div className="absolute left-8 top-12 bottom-[-48px] w-1 bg-border/20 rounded-full" />
                      )}
                      <div className="flex gap-8">
                        <div className={cn(
                          "h-16 w-16 rounded-[2rem] flex items-center justify-center shrink-0 z-10 shadow-xl transition-all duration-500 group-hover:scale-110",
                          phase.progress === 100 ? "bg-primary text-white" : "bg-secondary text-muted-foreground border-4 border-white"
                        )}>
                          {phase.progress === 100 ? <Trophy className="h-8 w-8" /> : <span className="text-xl font-black">{idx + 1}</span>}
                        </div>
                        <div className="flex-1 pt-2">
                          <div className="flex justify-between items-center mb-3">
                            <h4 className="font-black text-lg uppercase tracking-tight">{phase.phase}</h4>
                            <span className="text-sm font-black text-primary">{phase.progress}%</span>
                          </div>
                          <Progress value={phase.progress} className="h-2 mb-6" />
                          <div className="flex flex-wrap gap-2">
                            {phase.lessons.map((lesson, lIdx) => (
                              <span key={lIdx} className="text-[10px] bg-secondary px-4 py-1.5 rounded-full font-black uppercase tracking-widest text-muted-foreground border border-border/20">
                                {lesson}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="diet" className="space-y-8">
                <div className="bg-white p-10 rounded-[3rem] border border-border/40 shadow-sm">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-primary/10 rounded-2xl">
                      <Apple className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Elite Fueling</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {Object.entries(DIET_PLAN).map(([meal, desc]) => (
                      <div key={meal} className="flex gap-6 group">
                        <div className="w-20 h-12 bg-secondary rounded-2xl flex items-center justify-center shrink-0 border border-border/20 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <span className="text-[10px] font-black uppercase tracking-[0.1em]">{meal}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-base font-bold tracking-tight text-foreground/80 leading-relaxed">{desc}</p>
                        </div>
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
