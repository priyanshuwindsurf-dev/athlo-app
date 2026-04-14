"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, Clock, User, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function HomePage() {
  const categories = ['Trending', 'Latest', 'Beginner Friendly', 'Coach Picks'];

  const getVideosByCategory = (category: string) => {
    return VIDEOS.filter(v => v.category.includes(category) || category === 'Trending' && v.category === 'Trending');
  };

  return (
    <div className="bg-background min-h-screen">
      <header className="px-6 pt-12 pb-6 bg-white border-b sticky top-0 z-20">
        <h1 className="text-2xl font-black text-primary italic uppercase tracking-wider">STRIDE ACADEMY</h1>
        <p className="text-muted-foreground text-sm font-medium">Elevate Your Performance</p>
      </header>

      <ScrollArea className="h-[calc(100vh-140px)]">
        <div className="pb-10">
          {categories.map((cat) => (
            <section key={cat} className="mt-8">
              <div className="flex items-center justify-between px-6 mb-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  {cat === 'Trending' && '🔥'}
                  {cat === 'Latest' && '🆕'}
                  {cat === 'Beginner Friendly' && '🎯'}
                  {cat === 'Coach Picks' && '🧠'}
                  {cat}
                </h2>
                <button className="text-primary text-sm font-semibold">View All</button>
              </div>

              <ScrollArea className="w-full whitespace-nowrap">
                <div className="flex gap-4 px-6 pb-4">
                  {getVideosByCategory(cat).map((video) => (
                    <div 
                      key={video.id + cat} 
                      className="inline-block w-[280px] bg-white rounded-3xl overflow-hidden shadow-sm border border-border/40 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                      <div className="relative h-44">
                        <Image 
                          src={video.thumbnail} 
                          alt={video.title} 
                          fill 
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                        <div className="absolute top-3 left-3">
                          <Badge className="bg-white/90 text-primary border-none font-bold text-[10px] uppercase">
                            {video.tag}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                            <Bookmark className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-md text-white px-2 py-0.5 rounded-lg text-xs font-medium">
                          <Clock className="h-3 w-3" />
                          {video.duration}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-12 w-12 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-accent/20">
                            <Play className="h-6 w-6 text-primary ml-1 fill-primary" />
                          </div>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-bold text-lg leading-tight mb-2 truncate">{video.title}</h3>
                        <div className="flex items-center gap-2">
                          <div className="h-6 w-6 rounded-full overflow-hidden bg-secondary">
                            <Image src="https://picsum.photos/seed/coachprof/40/40" alt="Coach" width={24} height={24} />
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">{video.coach}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="invisible" />
              </ScrollArea>
            </section>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}