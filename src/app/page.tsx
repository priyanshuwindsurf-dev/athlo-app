
"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, Clock, User, Bookmark, Flame } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

export default function HomePage() {
  const categories = ['Trending', 'Latest', 'Beginner Friendly', 'Coach Picks'];

  const getVideosByCategory = (category: string) => {
    return VIDEOS.filter(v => v.category.includes(category) || (category === 'Trending' && v.category === 'Trending'));
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="px-6 pt-12 pb-6 bg-white border-b md:hidden">
        <h1 className="text-2xl font-black text-primary italic uppercase tracking-wider">STRIDE ACADEMY</h1>
        <p className="text-muted-foreground text-sm font-medium">Elevate Your Performance</p>
      </header>

      <div className="max-w-7xl mx-auto py-8 px-6 md:px-12">
        {/* Desktop Hero/Welcome */}
        <div className="hidden md:flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-black text-foreground">WELCOME BACK, <span className="text-primary">CHAMP.</span></h2>
            <p className="text-muted-foreground text-lg mt-2 font-medium">Ready to break your personal best today?</p>
          </div>
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-border/40 flex items-center gap-6">
            <div className="text-center px-4 border-r">
              <p className="text-2xl font-black text-primary">3</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Day Streak</p>
            </div>
            <div className="text-center px-4">
              <p className="text-2xl font-black text-accent">12</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Drills Done</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          {categories.map((cat) => (
            <section key={cat}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black flex items-center gap-3">
                  <span className="text-3xl">
                    {cat === 'Trending' && '🔥'}
                    {cat === 'Latest' && '🆕'}
                    {cat === 'Beginner Friendly' && '🎯'}
                    {cat === 'Coach Picks' && '🧠'}
                  </span>
                  {cat}
                </h2>
                <button className="text-primary text-sm font-black uppercase tracking-widest hover:underline transition-all">
                  Browse All
                </button>
              </div>

              {/* Responsive container: horizontal scroll on mobile, grid on desktop */}
              <div className="md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-8">
                <ScrollArea className="w-full whitespace-nowrap md:whitespace-normal pb-4 md:pb-0">
                  <div className="flex md:contents gap-6">
                    {getVideosByCategory(cat).map((video) => (
                      <div 
                        key={video.id + cat} 
                        className="inline-block w-[280px] md:w-full bg-white rounded-[2rem] overflow-hidden shadow-sm border border-border/40 transition-all hover:shadow-xl hover:-translate-y-1 duration-300"
                      >
                        <div className="relative aspect-video">
                          <Image 
                            src={video.thumbnail} 
                            alt={video.title} 
                            fill 
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-white/95 text-primary border-none font-black text-[10px] uppercase px-3 py-1 shadow-sm">
                              {video.tag}
                            </Badge>
                          </div>
                          <div className="absolute top-4 right-4">
                            <button className="p-2.5 bg-white/10 backdrop-blur-md rounded-xl text-white hover:bg-white/20 transition-colors">
                              <Bookmark className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/50 backdrop-blur-md text-white px-2.5 py-1 rounded-full text-xs font-bold">
                            <Clock className="h-3 w-3" />
                            {video.duration}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <div className="h-14 w-14 bg-accent rounded-full flex items-center justify-center shadow-2xl shadow-accent/50 scale-90 group-hover:scale-100 transition-transform">
                              <Play className="h-7 w-7 text-primary ml-1 fill-primary" />
                            </div>
                          </div>
                        </div>
                        <div className="p-6">
                          <h3 className="font-black text-lg leading-tight mb-3 truncate group-hover:text-primary transition-colors">{video.title}</h3>
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full overflow-hidden border-2 border-secondary shadow-sm">
                              <Image src="https://picsum.photos/seed/coachprof/80/80" alt="Coach" width={32} height={32} />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-xs font-black text-foreground">{video.coach}</span>
                              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Master Coach</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" className="md:hidden" />
                </ScrollArea>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
