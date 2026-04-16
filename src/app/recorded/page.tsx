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
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        <header className="pb-6 md:pb-8 flex flex-row md:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl md:text-3xl font-black uppercase tracking-tight">THE <span className="text-primary">VAULT</span></h1>
            <p className="text-muted-foreground  text-[10px] md:text-sm font-medium">Personalized training library.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-2xl px-3 md:px-4 border-2 font-bold flex gap-2">
              <Filter className="h-4 w-4 " />
              <p hidden className="md:block"> Filters</p>
            </Button>
            <Button className="rounded-2xl h-9 px-4 text-[10px] font-black uppercase tracking-widest shadow-md">
              Resume Last
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Recommended for you */}
          <section className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-primary/10 rounded-lg">
                <CheckCircle2 className="text-primary h-4 w-4" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight">Recommended</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommended.map((video) => (
                <div key={video.id} className="bg-white p-4 rounded-2xl flex items-center gap-4 border border-border/40 shadow-sm hover:shadow-md transition-all group">
                  <div className="relative h-20 w-32 md:h-32 md:w-40 flex-shrink-0 rounded-xl overflow-hidden">
                    <Image src={video.thumbnail} alt={video.title} fill className="object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="h-4 w-4 text-white fill-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-accent text-[10px] md:text-xs font-black uppercase tracking-widest mb-1 block">
                      {video.tag}
                    </span>
                    <h3 className="font-black text-xs md:text-base leading-tight mb-1 line-clamp-2">{video.title}</h3>
                    <p className="text-[9px] md:text-[10px] text-muted-foreground font-bold uppercase truncate">{video.coach}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-4 space-y-6">
            <div className="bg-primary p-6 rounded-3xl text-white shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                {/* Icon scales up on medium screens */}
                <History className="h-4 w-4 md:h-5 md:w-5 text-accent" />
                <h2 className="text-sm md:text-base font-black uppercase tracking-tight">Continue</h2>
              </div>
              <div className="space-y-4">
                {continuing.slice(0, 2).map((video) => (
                  <div key={video.id} className="group cursor-pointer">
                    <div className="flex justify-between items-end mb-1.5">
                      {/* Title scales from 10px to 14px */}
                      <h4 className="font-bold text-[10px] md:text-sm line-clamp-1 flex-1 pr-4">
                        {video.title}
                      </h4>
                      {/* Percentage scales from 8px to 12px */}
                      <span className="text-[8px] md:text-xs text-white/60 font-black">75%</span>
                    </div>
                    <Progress value={75} className="h-1.5 bg-white/20" />
                  </div>
                ))}
              </div>
              {/* Button becomes taller and text becomes larger on medium screens */}
              <Button className="w-full mt-6 h-9 md:h-11 bg-white text-primary hover:bg-white/90 text-[10px] md:text-xs font-black uppercase rounded-xl">
                Full History
              </Button>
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
