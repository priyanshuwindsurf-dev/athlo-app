"use client";

import Image from "next/image";
import { ScrollArea, ScrollBar } from "./scroll-area";

interface Story {
  id: number;
  name: string;
  avatar: string;
  hasStatus: boolean;
}

const stories: Story[] = [
  { id: 1, name: "You", avatar: "https://randomuser.me/api/portraits/men/1.jpg", hasStatus: false },
  { id: 2, name: "John", avatar: "https://randomuser.me/api/portraits/men/2.jpg", hasStatus: true },
  { id: 3, name: "Jane", avatar: "https://randomuser.me/api/portraits/women/3.jpg", hasStatus: true },
  { id: 4, name: "Bob", avatar: "https://randomuser.me/api/portraits/men/4.jpg", hasStatus: false },
  { id: 5, name: "Alice", avatar: "https://randomuser.me/api/portraits/women/5.jpg", hasStatus: true },
  { id: 6, name: "Charlie", avatar: "https://randomuser.me/api/portraits/men/6.jpg", hasStatus: true },
  { id: 7, name: "Daisy", avatar: "https://randomuser.me/api/portraits/women/7.jpg", hasStatus: false },
  { id: 8, name: "Ethan", avatar: "https://randomuser.me/api/portraits/men/8.jpg", hasStatus: true },
  { id: 9, name: "Grace", avatar: "https://randomuser.me/api/portraits/women/9.jpg", hasStatus: false },
  { id: 10, name: "Henry", avatar: "https://randomuser.me/api/portraits/men/10.jpg", hasStatus: true },
];

export function UserStatus() {
  return (
    <div className="w-full">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 pb-3">
          {stories.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-2">
              <div className={`relative w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden p-1 ${story.hasStatus ? 'bg-gradient-to-tr from-yellow-400 to-primary' : ''}`}>
                <div className="w-full h-full bg-white rounded-full p-0.5">
                  <Image
                    src={story.avatar}
                    alt={story.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <span className="text-xs md:text-sm font-medium text-foreground">{story.name}</span>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}