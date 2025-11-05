'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Play, 
  Star, 
  Circle, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  Trophy,
  History,
  Badge,
  Settings,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import SportsBookSidebar from '@/components/sports-book/SportsBookSidebar';
import LiveEvents from '@/components/sports-book/LiveEvents';
import SoccerLiveEvents from '@/components/sports-book/SoccerLiveEvents';
import TennisLiveEvents from '@/components/sports-book/TennisLiveEvents';
import SRLEvents from '@/components/sports-book/SRLEvents';
import AmericanFootballEvents from '@/components/sports-book/AmericanFootballEvents';

const SoccerBallIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a10 10 0 0 0-7.5 16.24"></path><path d="M12 2a10 10 0 0 1 7.5 16.24"></path><path d="M2.5 9.5h19"></path><path d="m9.5 2.5 3 10-3 9.5"></path><path d="m14.5 2.5-3 10 3 9.5"></path></svg>
);

const TennisBallIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M4.2 4.2c2.34 2.34 5.4 3.8 8.8 3.8s6.46-1.46 8.8-3.8"></path><path d="M19.8 19.8c-2.34-2.34-5.4-3.8-8.8-3.8s-6.46 1.46-8.8 3.8"></path></svg>
);

const AmericanFootballIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z"></path><path d="m15.5 9-4.5 7"></path><path d="m8.5 9l4.5 7"></path><path d="M16.5 13H18"></path><path d="M6 13h1.5"></path></svg>
);

const BadmintonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16z"></path><path d="M12 18v-8"></path><path d="M12 10a2 2 0 0 1-2-2V4h4v4a2 2 0 0 1-2 2z"></path></svg>
);

const BaseballIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M4.2 14.2l5.6-5.6"></path><path d="M14.2 4.2l5.6 5.6"></path><path d="m7 7-1.42 1.42"></path></svg>
);

const BasketballIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M4.2 14.2l5.6-5.6"></path><path d="M14.2 4.2l5.6 5.6"></path><path d="M4.2 9.8l5.6 5.6"></path><path d="M14.2 19.8l5.6-5.6"></path><path d="M2 12h20"></path><path d="M12 2v20"></path></svg>
);

const DartsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"/><path d="m15.5 15.5-4-4"/><path d="M22 12h-4"/><path d="M12 2v4"/><path d="m4.929 4.929 2.828 2.828"/><path d="m2 12h4"/><path d="m4.929 19.071 2.828-2.828"/><path d="M12 22v-4"/><path d="m19.071 19.071-2.828-2.828"/><path d="m19.071 4.929-2.828 2.828"/><circle cx="12" cy="12" r="3"/></svg>
);

const FutsalIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.21 1.21 0 0 0 1.72 0L21.64 5.36a1.21 1.21 0 0 0 0-1.72Z"></path><path d="m10 10-1.5 1.5"></path><path d="m13 13-1.5 1.5"></path><path d="m16 16-1.5 1.5"></path><path d="m6 18 6-6"></path><path d="m3 21 6-6"></path><path d="M7.5 2.5 18 13"></path><path d="M11 2 22 13"></path></svg>
);


const SportsBookPage = () => {
  const bcciLogo = PlaceHolderImages.find(img => img.id === 'bcci-logo');
  const cricketAustraliaLogo = PlaceHolderImages.find(img => img.id === 'cricket-australia-logo');
  const cricketBanner = PlaceHolderImages.find(img => img.id === 'banner-cricket');

  const [activeSport, setActiveSport] = useState('Cricket');

  const sports = [
    { name: 'Cricket', icon: <Trophy className="w-4 h-4"/>, count: 18 },
    { name: 'Soccer', icon: <SoccerBallIcon/>, count: 259 },
    { name: 'Tennis', icon: <TennisBallIcon/>, count: 66 },
    { name: 'SRL', icon: <span className="text-xs font-bold">SRL</span>, count: 39 },
    { name: 'American Football', icon: <AmericanFootballIcon/>, count: 12 },
    { name: 'Badminton', icon: <BadmintonIcon/>, count: 43 },
    { name: 'Baseball', icon: <BaseballIcon/>, count: 0 },
    { name: 'Basketball', icon: <BasketballIcon/>, count: 124 },
    { name: 'Darts', icon: <DartsIcon/>, count: 5 },
    { name: 'Futsal', icon: <FutsalIcon/>, count: 0 },
  ];

  return (
    <div className="bg-gray-100 dark:bg-black min-h-screen">
      <div className="container mx-auto px-0 sm:px-4 py-1">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4">
          <aside className="hidden lg:block">
            <SportsBookSidebar />
          </aside>
          <main>
            <div className="bg-white dark:bg-gray-900 rounded-md">
                <div className="relative w-full aspect-[16/5] rounded-t-md">
                  {cricketBanner && (
                    <Image
                      src={cricketBanner.imageUrl}
                      alt={cricketBanner.description}
                      fill
                      className="object-cover rounded-t-md"
                      data-ai-hint={cricketBanner.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-700/80 via-yellow-700/70 to-green-800/90 flex items-center justify-between p-8 rounded-t-md">
                      <div className="flex items-center gap-8">
                          {bcciLogo && <div className="relative w-32 h-32"><Image src={bcciLogo.imageUrl} alt={bcciLogo.description} fill className="object-contain" data-ai-hint={bcciLogo.imageHint} /></div>}
                          {cricketAustraliaLogo && <div className="relative w-32 h-32"><Image src={cricketAustraliaLogo.imageUrl} alt={cricketAustraliaLogo.description} fill className="object-contain" data-ai-hint={cricketAustraliaLogo.imageHint} /></div>}
                      </div>
                      <div className="text-right text-white">
                          <div className="flex items-center gap-4">
                              <h3 className="text-5xl font-bold">3 <span className="text-2xl">ODIS</span></h3>
                              <h3 className="text-5xl font-bold">5 <span className="text-2xl">T20S</span></h3>
                          </div>
                          <p className="font-bold text-lg mt-2">INDIA TOUR OF AUSTRALIA, 2025</p>
                          <p className="text-sm">OCT 19 - NOV 08</p>
                      </div>
                  </div>
                </div>
                 <div className="p-2 flex items-center gap-1 overflow-x-auto hide-scrollbar bg-gray-200 dark:bg-gray-800 rounded-b-md">
                    <Button variant="ghost" size="icon" className="h-8 w-8"><Star className="w-5 h-5"/></Button>
                    {sports.map(sport => (
                        <Button key={sport.name} variant={activeSport === sport.name ? 'secondary' : 'ghost'} onClick={() => setActiveSport(sport.name)} className={cn("flex items-center gap-2 text-xs h-8 px-3 whitespace-nowrap", {'dark:bg-slate-600 dark:text-white': activeSport === sport.name})}>
                           {sport.icon}
                           <span>{sport.name}</span>
                           {sport.count > 0 && <span className="text-blue-500 font-bold">{sport.count}</span>}
                        </Button>
                    ))}
                 </div>
            </div>
            <div className="mt-4">
                {activeSport === 'Cricket' && <LiveEvents />}
                {activeSport === 'Soccer' && <SoccerLiveEvents />}
                {activeSport === 'Tennis' && <TennisLiveEvents />}
                {activeSport === 'SRL' && <SRLEvents />}
                {activeSport === 'American Football' && <AmericanFootballEvents />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SportsBookPage;
