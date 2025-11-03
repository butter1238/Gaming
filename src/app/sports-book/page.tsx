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
import { Calendar, Play, Star, Circle, Search, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

const SportsBookSidebar = () => {
  const menuItems = [
    { name: 'Events', icon: <Calendar size={24} /> },
    { name: 'Live', icon: <Play size={24} /> },
    { name: 'Favourite', icon: <Star size={24} /> },
  ];

  const bottomMenuItems = [
    { name: 'My Bets', icon: <Circle size={20} /> },
    { name: 'Results', icon: <Calendar size={20} /> },
    { name: 'Search', icon: <Search size={20} /> },
  ];

  return (
    <aside className="hidden lg:flex flex-col gap-2 w-24">
      {menuItems.map((item, index) => (
        <Button
          key={item.name}
          variant={item.name === 'Events' ? 'default' : 'ghost'}
          className={cn(
            'flex flex-col items-center justify-center h-20 w-full text-xs font-bold rounded-md',
            item.name === 'Events'
              ? 'bg-primary text-primary-foreground'
              : 'bg-card text-card-foreground hover:bg-muted'
          )}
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
          className="flex flex-col items-center justify-center h-20 w-full text-xs font-bold bg-card text-card-foreground hover:bg-muted rounded-md"
        >
          {item.icon}
          <span>{item.name}</span>
        </Button>
      ))}
       <div className="relative h-20 w-full">
        <Button variant="ghost" className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
            <ChevronLeft size={24} />
        </Button>
       </div>
      <div className="text-center text-xs text-muted-foreground uppercase py-2 border-t mt-2">
        All Sports
      </div>
    </aside>
  );
};


const SportsBookPage = () => {
  const bcciLogo = PlaceHolderImages.find(img => img.id === 'bcci-logo');
  const cricketAustraliaLogo = PlaceHolderImages.find(img => img.id === 'cricket-australia-logo');

  const slides = [
    {
      id: 'slide1',
      bgColor: 'bg-[#a1782d]',
      content: (
        <div className="flex items-center justify-center w-full h-full p-8 text-white relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#a1782d] via-[#a1782d] to-transparent z-10" style={{width: '60%'}}></div>
           <div
            className="absolute right-0 top-0 bottom-0 bg-[#0f5132] z-0"
            style={{
              clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)',
              width: '50%',
            }}
          ></div>
          <div className="flex items-center justify-around w-full h-full z-20">
            {bcciLogo && <Image src={bcciLogo.imageUrl} alt={bcciLogo.description} width={150} height={150} className="object-contain" data-ai-hint={bcciLogo.imageHint} />}
            {cricketAustraliaLogo && <Image src={cricketAustraliaLogo.imageUrl} alt={cricketAustraliaLogo.description} width={150} height={150} className="object-contain" data-ai-hint={cricketAustraliaLogo.imageHint} />}
            <div className="text-right">
              <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold">3</p>
                    <p className="text-lg font-semibold tracking-widest">ODIS</p>
                  </div>
                  <div className="text-center">
                    <p className="text-4xl font-bold text-lime-400">5</p>
                    <p className="text-lg font-semibold tracking-widest text-lime-400">T20S</p>
                  </div>
              </div>
              <p className="font-bold text-lg mt-2">INDIA TOUR OF AUSTRALIA, 2025</p>
              <p className="font-semibold text-sm">OCT 19 - NOV 08</p>
            </div>
          </div>
        </div>
      ),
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
              {slides.map(slide => (
                <CarouselItem key={slide.id}>
                  <div className={cn("relative aspect-[16/5] w-full rounded-md overflow-hidden", slide.bgColor)}>
                    {slide.content}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 bg-black/50 text-white border-none hover:bg-black/70" />
            <CarouselNext className="right-2 bg-black/50 text-white border-none hover:bg-black/70" />
          </Carousel>
        </main>
      </div>
    </div>
  );
};

export default SportsBookPage;
