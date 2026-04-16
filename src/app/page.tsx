"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, Clock, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { UserStatus } from '@/components/ui/user-status';

export default function HomePage() {
  const categories = ['Trending', 'Latest', 'Beginner Friendly', 'Coach Picks'];

  const getVideosByCategory = (category: string) => {
    return VIDEOS.filter(v => v.category.includes(category) || (category === 'Trending' && v.category === 'Trending'));
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-7xl mx-auto py-4 md:py-8 px-4 md:px-6">
        {/* User Status Section */}
        <div className="mb-6 md:mb-10">
          <UserStatus />
        </div>

        {/* Welcome Dashboard Section */}
        <div className="flex items-center justify-between mb-6 md:mb-10">
          <div>
            <h2 className="text-xl md:text-3xl font-black text-foreground leading-tight uppercase tracking-tight">
              WELCOME BACK, <span className="text-primary italic">ATHLETE.</span>
            </h2>
            <p className="text-muted-foreground text-[10px] md:text-sm mt-1 font-medium">Ready to break your personal best today?</p>
          </div>
          <div className="hidden sm:flex bg-white p-2 md:p-3 rounded-2xl shadow-sm border border-border/40 items-center gap-4 md:gap-6">
            <div className="text-center px-2 md:px-3 border-r border-border/60">
              <p className="text-lg md:text-xl font-black text-primary">3</p>
              <p className="text-[7px] md:text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Streak</p>
            </div>
            <div className="text-center px-2 md:px-3">
              <p className="text-lg md:text-xl font-black text-accent">12</p>
              <p className="text-[7px] md:text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Drills</p>
            </div>
          </div>
        </div>

        <div className="space-y-8 md:space-y-12">
          {categories.map((cat) => (
            <section key={cat} className="group">
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <h2 className="text-sm md:text-lg font-black flex items-center gap-2 md:gap-3 uppercase tracking-tighter">
                  <span className="text-base md:text-xl bg-secondary h-8 w-8 md:h-10 md:w-10 flex items-center justify-center rounded-xl shadow-inner">
                    {cat === 'Trending' && '🔥'}
                    {cat === 'Latest' && '🆕'}
                    {cat === 'Beginner Friendly' && '🎯'}
                    {cat === 'Coach Picks' && '🧠'}
                  </span>
                  {cat}
                </h2>
                <button className="bg-white border border-border/40 px-3 md:px-4 py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm">
                  View All
                </button>
              </div>

              {/* Enhanced Horizontal Scroll Layout */}
              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-3 md:gap-5 pb-4">
                  {getVideosByCategory(cat).map((video) => (
                    <div 
                      key={video.id + cat} 
                      className="inline-block w-[200px] md:w-[280px] bg-white rounded-2xl md:rounded-[2rem] overflow-hidden shadow-sm border border-border/40 transition-all hover:shadow-lg hover:-translate-y-1 duration-500 cursor-pointer group/card"
                    >
                      <div className="relative aspect-video">
                        <Image 
                          src={video.thumbnail} 
                          alt={video.title} 
                          fill 
                          className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover/card:opacity-60 transition-opacity" />
                        
                        <div className="absolute top-2 md:top-3 left-2 md:left-3">
                          <Badge className="bg-white/95 text-primary border-none font-black text-[7px] md:text-[8px] uppercase px-2 py-0.5 shadow-sm">
                            {video.tag}
                          </Badge>
                        </div>

                        <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 flex items-center gap-1 bg-black/40 backdrop-blur-md text-white px-2 py-1 rounded-full text-[7px] md:text-[9px] font-bold border border-white/10">
                          <Clock className="h-2.5 w-2.5" />
                          {video.duration}
                        </div>

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                          <div className="h-10 w-10 md:h-12 md:w-12 bg-accent rounded-full flex items-center justify-center shadow-xl shadow-accent/40 scale-90 group-hover/card:scale-100 transition-transform">
                            <Play className="h-5 w-5 md:h-6 md:w-6 text-primary ml-0.5 fill-primary" />
                          </div>
                        </div>
                      </div>

                      <div className="p-3 md:p-4">
                        <h3 className="font-black text-xs md:text-sm leading-tight mb-2 whitespace-normal line-clamp-2 group-hover/card:text-primary transition-colors tracking-tight uppercase">{video.title}</h3>
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 md:h-8 md:w-8 rounded-lg overflow-hidden border border-secondary shadow-sm">
                            <Image src="https://picsum.photos/seed/coachprof/80/80" alt="Coach" width={32} height={32} className="object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[9px] md:text-[10px] font-black text-foreground uppercase truncate w-24 md:w-32">{video.coach}</span>
                            <span className="text-[7px] md:text-[8px] text-muted-foreground font-bold uppercase tracking-widest">Coach</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="h-1" />
              </ScrollArea>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
