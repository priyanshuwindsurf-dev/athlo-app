
"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, Clock, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function HomePage() {
  const categories = ['Trending', 'Latest', 'Beginner Friendly', 'Coach Picks'];

  const getVideosByCategory = (category: string) => {
    return VIDEOS.filter(v => v.category.includes(category) || (category === 'Trending' && v.category === 'Trending'));
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto py-8 md:py-12 px-4 md:px-12">
        {/* Welcome Dashboard Section */}
        <div className="flex items-center justify-between mb-10 md:mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-foreground leading-tight">
              WELCOME BACK, <span className="text-primary italic">CHAMP.</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-xl mt-2 font-medium">Ready to break your personal best today?</p>
          </div>
          <div className="hidden sm:flex bg-white p-3 md:p-5 rounded-[2rem] shadow-sm border border-border/40 items-center gap-4 md:gap-8">
            <div className="text-center px-2 md:px-4 border-r border-border/60">
              <p className="text-xl md:text-3xl font-black text-primary">3</p>
              <p className="text-[8px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Day Streak</p>
            </div>
            <div className="text-center px-2 md:px-4">
              <p className="text-xl md:text-3xl font-black text-accent">12</p>
              <p className="text-[8px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Drills Done</p>
            </div>
          </div>
        </div>

        <div className="space-y-12 md:space-y-16">
          {categories.map((cat) => (
            <section key={cat} className="group">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl md:text-3xl font-black flex items-center gap-3 md:gap-4 uppercase tracking-tighter">
                  <span className="text-2xl md:text-4xl bg-secondary h-12 w-12 md:h-16 md:w-16 flex items-center justify-center rounded-2xl shadow-inner">
                    {cat === 'Trending' && '🔥'}
                    {cat === 'Latest' && '🆕'}
                    {cat === 'Beginner Friendly' && '🎯'}
                    {cat === 'Coach Picks' && '🧠'}
                  </span>
                  {cat}
                </h2>
                <button className="bg-white border-2 border-border/40 px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                  Browse All
                </button>
              </div>

              {/* Universal Horizontal Scroll Layout */}
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-4 md:gap-8 pb-6">
                  {getVideosByCategory(cat).map((video) => (
                    <div 
                      key={video.id + cat} 
                      className="inline-block w-[280px] md:w-[400px] bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm border border-border/40 transition-all hover:shadow-2xl hover:-translate-y-2 duration-500 cursor-pointer group/card"
                    >
                      <div className="relative aspect-video">
                        <Image 
                          src={video.thumbnail} 
                          alt={video.title} 
                          fill 
                          className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover/card:opacity-80 transition-opacity" />
                        
                        <div className="absolute top-4 md:top-6 left-4 md:left-6">
                          <Badge className="bg-white/95 text-primary border-none font-black text-[8px] md:text-[10px] uppercase px-3 py-1 shadow-md">
                            {video.tag}
                          </Badge>
                        </div>

                        <div className="absolute top-4 md:top-6 right-4 md:right-6">
                          <button className="p-2.5 md:p-3 bg-white/10 backdrop-blur-md rounded-2xl text-white hover:bg-white/30 transition-colors border border-white/20">
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 flex items-center gap-1.5 bg-black/50 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] md:text-xs font-bold border border-white/10">
                          <Clock className="h-3 w-3" />
                          {video.duration}
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                          <div className="h-16 w-16 md:h-20 md:w-20 bg-accent rounded-full flex items-center justify-center shadow-2xl shadow-accent/50 scale-90 group-hover/card:scale-100 transition-transform">
                            <Play className="h-8 w-8 md:h-10 md:w-10 text-primary ml-1 fill-primary" />
                          </div>
                        </div>
                      </div>

                      <div className="p-6 md:p-8">
                        <h3 className="font-black text-lg md:text-2xl leading-tight mb-4 whitespace-normal line-clamp-2 group-hover/card:text-primary transition-colors tracking-tighter uppercase">{video.title}</h3>
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl overflow-hidden border-2 border-secondary shadow-md rotate-[-5deg]">
                            <Image src="https://picsum.photos/seed/coachprof/80/80" alt="Coach" width={48} height={48} className="object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-xs md:text-sm font-black text-foreground uppercase">{video.coach}</span>
                            <span className="text-[8px] md:text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Master Coach</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="h-2" />
              </ScrollArea>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
