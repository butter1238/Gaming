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
    </aside>
  );
};


const SportsBookPage = () => {
  const bcciLogo = PlaceHolderImages.find(p => p.id === 'logo-bcci');
  const cricketAustraliaLogo = PlaceHolderImages.find(p => p.id === 'logo-cricket-australia');
  
  const carouselContent = [
    {
      id: 'india-aus-tour',
      backgroundClass: 'bg-gradient-to-r from-[#B98E3A] via-[#B98E3A] to-green-800',
      content: (
        <div className="flex items-center justify-around w-full h-full p-8 text-white">
          {bcciLogo && <Image src={bcciLogo.imageUrl} alt={bcciLogo.description} width={150} height={150} className="object-contain" data-ai-hint={bcciLogo.imageHint} />}
          {cricketAustraliaLogo && <Image src={cricketAustraliaLogo.imageUrl} alt={cricketAustraliaLogo.description} width={100} height={100} className="object-contain" data-ai-hint={cricketAustraliaLogo.imageHint} />}
          <div className="text-right">
            <div className="flex items-center gap-4">
              <p className="text-4xl font-bold text-cyan-400">3 <span className="text-lg text-white">ODIS</span></p>
              <p className="text-4xl font-bold text-lime-400">5 <span className="text-lg text-white">T20S</span></p>
            </div>
            <p className="text-xl font-bold mt-2">INDIA TOUR OF AUSTRALIA, 2025</p>
            <p className="text-sm">OCT 19 - NOV 08</p>
          </div>
        </div>
      )
    },
    // You can add more carousel items here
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
