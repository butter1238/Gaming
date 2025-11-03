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
import { Calendar, Play, Star, Circle, Search, ChevronLeft, ChevronRight, Futbol, TennisBall, Football, Darts } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

const BadmintonIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m6 9 6 6 6-6" />
        <path d="m6 15 6 6 6-6" />
    </svg>
);

const BaseballIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 12a5.73 5.73 0 0 0-5.68 4.5" />
        <path d="M12 12a5.73 5.73 0 0 1 5.68 4.5" />
        <path d="M4.5 17.68A5.73 5.73 0 0 1 12 12" />
        <path d="M19.5 17.68A5.73 5.73 0 0 0 12 12" />
    </svg>
);

const BasketballIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a5 5 0 0 0-5 5c0 1.66 1.34 3 3 3s3-1.34 3-3a5 5 0 0 0-1-3z" />
    <path d="M12 22a5 5 0 0 1 5-5c0-1.66-1.34-3-3-3s-3 1.34-3 3a5 5 0 0 1 1 3z" />
    <path d="M2 12h20" />
  </svg>
);

const SportsBookSidebar = () => {
  const menuItems = [
    { name: 'All Sports', icon: <ChevronLeft size={20} /> },
    { name: 'Cricket', icon: <CricketIcon className="h-5 w-5" /> },
    { name: 'Soccer', icon: <Futbol size={20} /> },
    { name: 'Tennis', icon: <TennisBall size={20} /> },
    { name: 'SRL', icon: <span className="font-bold text-xs">SRL</span> },
    { name: 'American Football', icon: <Football size={20} /> },
    { name: 'Badminton', icon: <BadmintonIcon className="h-5 w-5" /> },
    { name: 'Baseball', icon: <BaseballIcon className="h-5 w-5" /> },
    { name: 'Basketball', icon: <BasketballIcon className="h-5 w-5" /> },
  ];

  return (
    <aside className="hidden lg:block w-60">
        <div className="bg-card rounded-md border">
            <div className="p-2 bg-gray-200 dark:bg-gray-800 text-sm font-bold border-b">All Sports</div>
            <ul>
                {menuItems.slice(1).map((item) => (
                <li key={item.name}>
                    <Button
                    variant={item.name === 'Cricket' ? 'secondary' : 'ghost'}
                    className={cn(
                        'w-full justify-between h-10 rounded-none',
                        item.name === 'Cricket' ? 'bg-slate-700 text-white' : ''
                    )}
                    >
                    <div className="flex items-center gap-2">
                        {item.icon}
                        <span className="text-sm">{item.name}</span>
                    </div>
                    <ChevronRight size={16} />
                    </Button>
                </li>
                ))}
            </ul>
        </div>
    </aside>
  );
};


const CricketIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="m13.23 13.23 7.07-7.07" />
        <path d="M5.21 5.21a2.12 2.12 0 0 1 3 3L3.5 12.9a.5.5 0 0 1-.71 0l-1.07-1.07a.5.5 0 0 1 0-.71Z" />
        <path d="M11.16 11.16a2.12 2.12 0 0 1-3-3L12.9 3.5a.5.5 0 0 1 .71 0l1.07 1.07a.5.5 0 0 1 0 .71Z" />
    </svg>
);

const SRLIcon = () => <div className="text-xs font-bold">SRL</div>;

const SportsCategoryBar = () => {
    const categories = [
        { name: 'Cricket', icon: <CricketIcon className="h-5 w-5" />, count: 13 },
        { name: 'Soccer', icon: <Futbol size={20} />, count: 281 },
        { name: 'Tennis', icon: <TennisBall size={20} />, count: 85 },
        { name: 'SRL', icon: <SRLIcon />, count: 35 },
        { name: 'American Football', icon: <Football size={20} />, count: 2 },
        { name: 'Badminton', icon: <BadmintonIcon className="h-5 w-5" />, count: 0 },
        { name: 'Baseball', icon: <BaseballIcon className="h-5 w-5" />, count: 0 },
        { name: 'Basketball', icon: <BasketballIcon className="h-5 w-5" />, count: 77 },
        { name: 'Darts', icon: <Darts size={20} />, count: 6 },
        { name: 'Futsal', icon: <Futbol size={20} />, count: 0 },
    ];
    return (
        <div className="bg-card rounded-md p-1 flex items-center gap-1 overflow-x-auto hide-scrollbar">
            <Button variant="ghost" size="icon" className="h-8 w-8 bg-gray-200 dark:bg-gray-800">
                <Star size={16}/>
            </Button>
            {categories.map(cat => (
                <Button key={cat.name} variant={cat.name === 'Cricket' ? 'secondary': 'ghost'} className={cn("flex items-center gap-2 h-8 px-3 rounded-md flex-shrink-0", cat.name === 'Cricket' ? 'bg-slate-700 text-white' : '')}>
                    {cat.icon}
                    <span className="text-sm font-medium">{cat.name}</span>
                    {cat.count > 0 && <span className="text-xs bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-gray-200 px-1.5 rounded-full">{cat.count}</span>}
                </Button>
            ))}
        </div>
    )
}

const LiveEvents = () => {
    const events = [
        {
            league: 'International / T20 Series Cyprus vs Bulga..',
            date: 'Today',
            time: '04:45 PM',
            team1: 'Cyprus',
            team2: 'Bulgaria',
            score: '0 : 92',
            odds: ['1.21', null, '4.1']
        },
        {
            league: 'South Africa / CSA Provincial T20 Knockout',
            date: 'Today',
            time: '04:25 PM',
            team1: 'Eastern Storm',
            team2: 'Eastern Cape Linyathi',
            score: '134 : 0',
            odds: ['2.5', null, '1.5']
        },
        {
            league: 'India / Ranji Trophy',
            date: 'Nov 01',
            time: '09:30 AM',
            team1: 'Punjab',
            team2: 'Goa',
            score: '325 : 439',
            odds: [null, null, null]
        }
    ];

    return (
        <Card>
            <CardContent className="p-0">
                <div className="p-2 border-b">
                    <h3 className="text-sm font-bold flex items-center gap-2"><span className="text-red-500 animate-pulse">((•))</span> LIVE EVENTS</h3>
                </div>
                {events.map((event, index) => (
                    <div key={index} className="grid grid-cols-[100px_1fr_auto] items-center p-3 border-b">
                        <div className="text-xs">
                            <p>{event.date}</p>
                            <p className="font-bold">{event.time}</p>
                            <p className="text-red-500 font-bold flex items-center gap-1">
                                <span className="animate-pulse">((•))</span> Live
                            </p>
                        </div>
                        <div className="text-sm">
                            <p className="text-muted-foreground text-xs">{event.league}</p>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-bold flex items-center gap-2"><CricketIcon className="h-4 w-4 text-green-500" />{event.team1}</p>
                                    <p className="font-bold flex items-center gap-2"><CricketIcon className="h-4 w-4 text-orange-500" />{event.team2}</p>
                                </div>
                                <Star className="h-5 w-5 text-gray-400 hover:text-yellow-400 cursor-pointer mr-4" />
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="text-center">
                                <p className="text-xs text-muted-foreground">Score</p>
                                <p className="font-bold text-sm bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-md">{event.score}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs text-muted-foreground">1x2</p>
                                <div className="flex gap-1 mt-1">
                                    <Button className="w-20 h-8 bg-slate-700 hover:bg-slate-600">{event.odds[0] ? event.odds[0] : <LockIcon />}</Button>
                                    <Button className="w-20 h-8 bg-slate-700 hover:bg-slate-600">{event.odds[1] ? event.odds[1] : <LockIcon />}</Button>
                                    <Button className="w-20 h-8 bg-slate-700 hover:bg-slate-600">{event.odds[2] ? event.odds[2] : <LockIcon />}</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
)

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
        <main className="flex-1 space-y-4">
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
          <SportsCategoryBar />
          <LiveEvents />
        </main>
      </div>
    </div>
  );
};

export default SportsBookPage;