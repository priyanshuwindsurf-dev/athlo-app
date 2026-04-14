"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, CheckCircle2, History, Filter } from 'lucide-react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';

export default function RecordedPage() {
  const recommended = VIDEOS.slice(0, 4);
  const continuing = VIDEOS.slice(4, 8);

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto p-6 md:p-12">
        <header className="pt-8 pb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black mb-2 uppercase tracking-tighter">Your <span className="text-primary">Vault</span></h1>
            <p className="text-muted-foreground font-medium">Personalized training library & history.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl border-2 font-bold flex gap-2">
              <Filter className="h-4 w-4" /> Filters
            </Button>
            <Button className="rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20">
              Resume Last
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Recommended for you - Side or main */}
          <section className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <CheckCircle2 className="text-primary h-6 w-6" />
                </div>
                <h2 className="text-2xl font-black uppercase tracking-tighter">Recommended</h2>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {recommended.map((video) => (
                <div key={video.id} className="bg-white p-4 rounded-[2.5rem] flex items-center gap-6 border border-border/40 shadow-sm hover:shadow-xl transition-all group">
                  <div className="relative h-28 w-44 flex-shrink-0 rounded-[1.5rem] overflow-hidden">
                    <Image src={video.thumbnail} alt={video.title} fill className="object-cover transition-transform group-hover:scale-110 duration-500" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <div className="h-10 w-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="h-5 w-5 text-white fill-white" />
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0 pr-2">
                    <span className="bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full font-black text-[8px] uppercase tracking-widest mb-2 inline-block">
                      {video.tag}
                    </span>
                    <h3 className="font-black text-base leading-tight mb-1 line-clamp-2">{video.title}</h3>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{video.coach}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Side stats / history */}
          <section className="space-y-8">
             <div className="bg-primary p-8 rounded-[2.5rem] text-white shadow-xl shadow-primary/20">
                <div className="flex items-center gap-3 mb-6">
                  <History className="h-6 w-6 text-accent" />
                  <h2 className="text-xl font-black uppercase tracking-tighter">Continue</h2>
                </div>
                <div className="space-y-6">
                  {continuing.slice(0, 2).map((video) => (
                    <div key={video.id} className="group cursor-pointer">
                      <div className="flex justify-between items-end mb-2">
                        <h4 className="font-bold text-sm line-clamp-1">{video.title}</h4>
                        <span className="text-[10px] text-white/60 font-black">75%</span>
                      </div>
                      <Progress value={75} className="h-2 bg-white/20" />
                      <p className="text-[10px] text-white/50 mt-2 font-bold uppercase tracking-widest italic">{video.duration} left</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-8 bg-white text-primary hover:bg-white/90 font-black uppercase rounded-2xl">
                  Full History
                </Button>
             </div>

             <div className="bg-white border-2 border-dashed p-6 rounded-[2.5rem] text-center">
                <p className="text-muted-foreground font-bold text-sm italic">"The only way to do it is to do it."</p>
                <p className="text-[10px] uppercase font-black tracking-widest text-primary mt-2">— Coach Marcus</p>
             </div>
          </section>
        </div>

        {/* Recently Added Grid */}
        <section className="mt-16 pb-12">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">Recently <span className="text-accent">Added</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {VIDEOS.map((video) => (
              <div key={video.id + 'recent'} className="group">
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden mb-3">
                  <Image src={video.thumbnail} alt={video.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h4 className="text-white font-black text-xs leading-tight line-clamp-2">{video.title}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
