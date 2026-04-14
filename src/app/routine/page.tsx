"use client";

import { ROUTINE_7_DAY, ROADMAP, DIET_PLAN } from '@/app/lib/mock-data';
import { Calendar, Flame, CheckCircle, ChevronRight, Apple, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function RoutinePage() {
  const currentDay = ROUTINE_7_DAY.find(d => d.status === 'current');

  return (
    <div className="bg-background min-h-screen p-6 pb-12">
      <header className="pt-8 pb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold">Your Routine</h1>
          <p className="text-muted-foreground">Stay consistent, stay elite.</p>
        </div>
        <div className="bg-accent/20 text-primary p-2 px-4 rounded-2xl flex items-center gap-2 border border-accent/30 animate-pulse">
          <Flame className="h-5 w-5 fill-primary" />
          <span className="font-bold">3 DAY STREAK</span>
        </div>
      </header>

      {/* Today's Plan */}
      {currentDay && (
        <section className="bg-primary text-white p-6 rounded-3xl shadow-xl shadow-primary/20 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap className="h-20 w-20" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-accent text-primary text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Today's Plan</span>
              <span className="text-white/60 text-sm font-medium">{currentDay.day} • Speed & Power</span>
            </div>
            <h2 className="text-2xl font-bold mb-4">{currentDay.title}</h2>
            <div className="space-y-3">
              {currentDay.tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full border border-white/30 flex items-center justify-center">
                    <div className="h-2 w-2 bg-accent rounded-full" />
                  </div>
                  <span className="text-sm font-medium">{task}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 bg-accent text-primary font-bold py-3 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-transform">
              Complete Session
            </button>
          </div>
        </section>
      )}

      <Tabs defaultValue="routine" className="w-full">
        <TabsList className="w-full h-14 rounded-2xl bg-white border border-border/40 p-1 mb-8 shadow-sm">
          <TabsTrigger value="routine" className="flex-1 rounded-xl h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all">7 Day Plan</TabsTrigger>
          <TabsTrigger value="roadmap" className="flex-1 rounded-xl h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Roadmap</TabsTrigger>
          <TabsTrigger value="diet" className="flex-1 rounded-xl h-full data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Diet & Recovery</TabsTrigger>
        </TabsList>

        <TabsContent value="routine" className="space-y-4">
          {ROUTINE_7_DAY.map((item, idx) => (
            <div 
              key={idx} 
              className={cn(
                "p-4 rounded-2xl flex items-center justify-between border transition-all",
                item.status === 'completed' ? "bg-white border-primary/20 opacity-60" : 
                item.status === 'current' ? "bg-white border-primary shadow-md ring-1 ring-primary/10" : "bg-white border-border/40"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "h-12 w-12 rounded-xl flex items-center justify-center font-bold text-lg",
                  item.status === 'completed' ? "bg-primary text-white" : 
                  item.status === 'current' ? "bg-accent text-primary" : "bg-secondary text-muted-foreground"
                )}>
                  {item.day}
                </div>
                <div>
                  <h3 className="font-bold text-sm">{item.title}</h3>
                  <p className="text-[10px] text-muted-foreground">{item.tasks.length} specific drills</p>
                </div>
              </div>
              {item.status === 'completed' ? (
                <CheckCircle className="text-primary h-6 w-6" />
              ) : (
                <ChevronRight className="text-muted-foreground h-6 w-6" />
              )}
            </div>
          ))}
        </TabsContent>

        <TabsContent value="roadmap" className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-border/40 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Athletics Learning Path</h3>
            <div className="space-y-8">
              {ROADMAP.map((phase, idx) => (
                <div key={idx} className="relative">
                  {idx !== ROADMAP.length - 1 && (
                    <div className="absolute left-6 top-10 bottom-[-32px] w-[2px] bg-border/40" />
                  )}
                  <div className="flex gap-4">
                    <div className={cn(
                      "h-12 w-12 rounded-full flex items-center justify-center shrink-0 z-10",
                      phase.progress === 100 ? "bg-primary text-white" : "bg-secondary text-muted-foreground border-2 border-border/40"
                    )}>
                      {phase.progress === 100 ? <CheckCircle className="h-6 w-6" /> : <span className="text-sm font-bold">{idx + 1}</span>}
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-bold text-sm">{phase.phase}</h4>
                        <span className="text-xs font-bold text-primary">{phase.progress}%</span>
                      </div>
                      <Progress value={phase.progress} className="h-1.5 mb-3" />
                      <div className="flex flex-wrap gap-2">
                        {phase.lessons.map((lesson, lIdx) => (
                          <span key={lIdx} className="text-[10px] bg-secondary px-2 py-0.5 rounded-full font-medium">
                            {lesson}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="diet" className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-border/40 shadow-sm">
            <div className="flex items-center gap-2 mb-6 text-primary">
              <Apple className="h-6 w-6" />
              <h3 className="text-lg font-bold">Recommended Nutrition</h3>
            </div>
            <div className="space-y-6">
              {Object.entries(DIET_PLAN).map(([meal, desc]) => (
                <div key={meal} className="flex gap-4">
                  <div className="w-16 h-10 bg-secondary rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-black uppercase text-muted-foreground">{meal}</span>
                  </div>
                  <div className="flex-1 border-b border-border/40 pb-4">
                    <p className="text-sm font-medium">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-accent/10 p-6 rounded-3xl border border-accent/20">
            <h3 className="font-bold text-primary mb-3">Pro Recovery Tips</h3>
            <ul className="space-y-2">
              <li className="text-sm flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent fill-accent text-primary" /> 8+ Hours Quality Sleep</li>
              <li className="text-sm flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent fill-accent text-primary" /> 3L Daily Hydration</li>
              <li className="text-sm flex items-center gap-2"><CheckCircle className="h-4 w-4 text-accent fill-accent text-primary" /> Foam Rolling Post-Sprint</li>
            </ul>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}