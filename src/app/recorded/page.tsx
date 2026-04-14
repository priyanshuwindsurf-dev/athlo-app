"use client";

import { VIDEOS } from '@/app/lib/mock-data';
import { Play, CheckCircle2, History } from 'lucide-react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';

export default function RecordedPage() {
  const recommended = VIDEOS.slice(0, 3);
  const continuing = VIDEOS.slice(4, 6);

  return (
    <div className="bg-background min-h-screen p-6">
      <header className="pt-8 pb-6">
        <h1 className="text-3xl font-bold mb-2">Recorded</h1>
        <p className="text-muted-foreground">Your personalized training library.</p>
      </header>

      {/* Recommended for you */}
      <section className="mt-4">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle2 className="text-primary h-5 w-5" />
          <h2 className="text-xl font-bold">Recommended for You</h2>
        </div>
        <div className="space-y-4">
          {recommended.map((video) => (
            <div key={video.id} className="bg-white p-3 rounded-2xl flex items-center gap-4 border border-border/40 shadow-sm">
              <div className="relative h-20 w-32 flex-shrink-0 rounded-xl overflow-hidden">
                <Image src={video.thumbnail} alt={video.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                  <Play className="h-6 w-6 text-white fill-white opacity-80" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm leading-tight mb-1 truncate">{video.title}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="bg-accent/20 text-accent-foreground px-1.5 py-0.5 rounded font-bold text-[8px] uppercase">{video.tag}</span>
                  • {video.coach}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1">12k views • 2 days ago</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Continue watching */}
      <section className="mt-8 pb-10">
        <div className="flex items-center gap-2 mb-4">
          <History className="text-primary h-5 w-5" />
          <h2 className="text-xl font-bold">Continue Watching</h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {continuing.map((video) => (
            <div key={video.id} className="bg-white rounded-2xl overflow-hidden border border-border/40 shadow-sm">
              <div className="relative h-28">
                <Image src={video.thumbnail} alt={video.title} fill className="object-cover" />
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-muted">
                  <div className="h-full bg-primary w-2/3" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <Play className="h-8 w-8 text-white fill-white opacity-90" />
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-xs truncate mb-1">{video.title}</h3>
                <p className="text-[10px] text-muted-foreground">{video.duration} remaining</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}