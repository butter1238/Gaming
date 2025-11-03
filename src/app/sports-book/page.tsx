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
import Link from 'next/link';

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
  const cricketBanner = PlaceHolderImages.find(p => p.id === 'banner-cricket');
  
  const carouselContent = [
    {
      id: 'cricket-banner',
      backgroundClass: '',
      content: cricketBanner ? (
        <Image 
            src={cricketBanner.imageUrl} 
            alt={cricketBanner.description} 
            fill 
            className="object-cover" 
            data-ai-hint={cricketBanner.imageHint} 
        />
      ) : null
    },
    {
      id: 'carousel-2',
      backgroundClass: '',
      content: <Image src="https://images.unsplash.com/photo-1627831389670-d20f5a01c536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXNpbm8lMjByb3VsZXR0ZXxlbnwwfHx8fDE3NjE4OTA5MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Casino roulette" fill className="object-cover" data-ai-hint="casino roulette" />
    },
     {
      id: 'carousel-1',
      backgroundClass: '',
      content: <Image src="https://images.unsplash.com/photo-1534375754046-291eefbbeff7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxzcG9ydHMlMjBzdGFkaXVtfGVufDB8fHx8MTc2MTg4NDYzN3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="Sports stadium" fill className="object-cover" data-ai-hint="sports stadium" />
    },
  ];

  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="flex gap-4">
        <SportsBookSidebar />
        <main className="flex-1">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {carouselContent.map(item => (
                <CarouselItem key={item.id}>
                  <div className={`relative aspect-[3/1] w-full rounded-md overflow-hidden ${item.backgroundClass}`}>
                    {item.content}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="absolute -right-5 top-1/2 -translate-y-1/2 flex flex-col gap-1">
              <CarouselPrevious className="relative static translate-y-0 h-10 w-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white border-slate-600" />
              <CarouselNext className="relative static translate-y-0 h-10 w-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white border-slate-600" />
            </div>
          </Carousel>
        </main>
      </div>
    </div>
  );
};

export default SportsBookPage;
