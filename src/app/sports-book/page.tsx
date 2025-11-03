'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Calendar, Play, Star, Circle, Search } from 'lucide-react';

const SportsBookSidebar = () => {
  const menuItems = [
    { name: 'Events', icon: <Calendar size={24} /> },
    { name: 'Live', icon: <Play size={24} /> },
    { name: 'Favourite', icon: <Star size={24} /> },
  ];

  const bottomMenuItems = [
    { name: 'My Bets', icon: <Circle size={24} /> },
    { name: 'Results', icon: <Calendar size={24} /> },
    { name: 'Search', icon: <Search size={24} /> },
  ];

  return (
    <aside className="hidden lg:flex flex-col gap-2 w-24">
      {menuItems.map((item, index) => (
        <Button
          key={item.name}
          variant={item.name === 'Events' ? 'default' : 'ghost'}
          className={`flex flex-col items-center justify-center h-20 w-full text-xs font-bold ${
            item.name === 'Events'
              ? 'bg-primary text-primary-foreground'
              : 'bg-card text-card-foreground hover:bg-muted'
          }`}
        >
          {item.icon}
          <span>{item.name}</span>
        </Button>
      ))}
      <div className="flex-grow" />
      {bottomMenuItems.map((item) => (
         <Button
          key={item.name}
          variant='ghost'
          className="flex flex-col items-center justify-center h-20 w-full text-xs font-bold bg-card text-card-foreground hover:bg-muted"
        >
          {item.icon}
          <span>{item.name}</span>
        </Button>
      ))}
      <div className="text-center text-xs text-muted-foreground uppercase py-2 border-t mt-2">
        All Sports
      </div>
    </aside>
  );
};


const SportsBookPage = () => {
  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="flex gap-4">
        <SportsBookSidebar />
        <main className="flex-1">
          {/* The carousel section has been removed */}
        </main>
      </div>
    </div>
  );
};

export default SportsBookPage;
