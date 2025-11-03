'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Calendar, Play, Star, Circle, Search, ChevronLeft, ChevronRight, Futbol, TennisBall, Football, Crosshair } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

const SportsBookPage = () => {
  const bcciLogo = PlaceHolderImages.find(img => img.id === 'bcci-logo');
  const cricketAustraliaLogo = PlaceHolderImages.find(img => img.id === 'cricket-australia-logo');
  const banner = PlaceHolderImages.find(img => img.id === 'banner-cricket');

  const sports = [
    { name: 'Cricket', icon: <Futbol /> },
    { name: 'Football', icon: <Football /> },
    { name: 'Tennis', icon: <TennisBall /> },
    { name: 'American Football', icon: <Football /> },
    { name: 'Badminton', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/><path d="m6 15 6 6 6-6"/></svg> },
    { name: 'Baseball', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg> },
    { name: 'Basketball', icon: <Circle /> },
    { name: 'Darts', icon: <Crosshair /> },
  ];

  return (
    <div className="bg-gray-100 dark:bg-black min-h-screen">
      <div className="container mx-auto px-0 sm:px-4 py-1">
        
        {/* Main Banner */}
        <Card className="w-full bg-cover bg-center rounded-lg overflow-hidden my-2" style={{backgroundImage: `url(${banner?.imageUrl})`}}>
          <CardContent className="p-0">
            <div className="bg-black/40">
              <div className="flex justify-between items-center p-4">
                <div className="text-white">
                  <h1 className="text-2xl font-bold">INDIA TOUR OF AUSTRALIA 2024-25</h1>
                  <p className="text-sm">5 Test / 20-Dec-24 - 07-Jan-25</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="icon" className="text-white"><ChevronLeft /></Button>
                  <Button variant="ghost" size="icon" className="text-white"><ChevronRight /></Button>
                </div>
              </div>
              <div className="flex items-center justify-around w-full h-full p-8 text-white">
                {bcciLogo && <Image src={bcciLogo.imageUrl} alt={bcciLogo.description} width={150} height={150} className="object-contain" data-ai-hint={bcciLogo.imageHint} />}
                {cricketAustraliaLogo && <Image src={cricketAustraliaLogo.imageUrl} alt={cricketAustraliaLogo.description} width={100} height={100} className="object-contain" data-ai-hint={cricketAustraliaLogo.imageHint} />}
                <div className="text-right">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-lg">Starts In</p>
                      <p className="text-3xl font-bold">180D:18H:33M</p>
                    </div>
                    <Button variant="destructive" size="lg">Place Bet</Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Live Events and Sports */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Sports List */}
          <div className="md:col-span-1">
            <Card className="rounded-lg overflow-hidden">
                <CardContent className="p-0">
                    <div className="p-3 bg-gray-800 text-white flex justify-between items-center">
                        <h2 className="font-bold">Sports</h2>
                        <Search className="h-5 w-5" />
                    </div>
                    <div className="flex justify-around items-center p-2 bg-gray-700 text-white text-sm">
                        <Button variant="ghost" className="flex flex-col h-auto p-1">
                            <Star className="h-5 w-5" />
                            <span>All</span>
                        </Button>
                        <Button variant="ghost" className="flex flex-col h-auto p-1">
                            <Circle className="h-5 w-5 text-green-500 fill-current" />
                            <span>Live</span>
                        </Button>
                        <Button variant="ghost" className="flex flex-col h-auto p-1">
                            <Calendar className="h-5 w-5" />
                            <span>Today</span>
                        </Button>
                         <Button variant="ghost" className="flex flex-col h-auto p-1">
                            <Calendar className="h-5 w-5" />
                            <span>Tomorrow</span>
                        </Button>
                    </div>
                    <div>
                        {sports.map(sport => (
                            <div key={sport.name} className="flex items-center justify-between p-3 border-b border-gray-700 text-sm">
                                <div className="flex items-center gap-3">
                                    {React.cloneElement(sport.icon, { className: "h-5 w-5" })}
                                    <span>{sport.name}</span>
                                </div>
                                <ChevronRight className="h-5 w-5" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
          </div>

          {/* Live Events */}
          <div className="md:col-span-2">
            <Card className="rounded-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="p-3 bg-gray-800 text-white flex justify-between items-center">
                    <h2 className="font-bold">Live Events</h2>
                    <Button variant="link" className="text-white">View All</Button>
                </div>
                <div className="p-4 space-y-4">
                  {/* Event 1 */}
                  <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2 text-sm">
                              <Play className="h-4 w-4 text-green-500 fill-current" />
                              <span>Live</span>
                          </div>
                          <Star className="h-5 w-5" />
                      </div>
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="font-bold">Team A</p>
                              <p className="font-bold">Team B</p>
                          </div>
                          <div className="flex gap-2">
                              <Button className="bg-blue-500 hover:bg-blue-600">1.85</Button>
                              <Button className="bg-pink-500 hover:bg-pink-600">2.10</Button>
                          </div>
                      </div>
                      <div className="text-xs text-gray-400 mt-2">
                          <p>0-0 (0.0 ov)</p>
                      </div>
                  </div>
                  {/* Event 2 */}
                  <div className="bg-gray-800 p-4 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2 text-sm">
                              <Play className="h-4 w-4 text-green-500 fill-current" />
                              <span>Live</span>
                          </div>
                          <Star className="h-5 w-5" />
                      </div>
                      <div className="flex items-center justify-between">
                          <div>
                              <p className="font-bold">Another Team</p>
                              <p className="font-bold">Opponent Team</p>
                          </div>
                          <div className="flex gap-2">
                              <Button className="bg-blue-500 hover:bg-blue-600">1.50</Button>
                              <Button className="bg-pink-500 hover:bg-pink-600">2.50</Button>
                          </div>
                      </div>
                       <div className="text-xs text-gray-400 mt-2">
                          <p>1-1 (15.3 ov)</p>
                      </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SportsBookPage;
