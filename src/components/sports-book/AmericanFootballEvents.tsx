'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';
import Link from 'next/link';

const upcomingEvents = [
    {
        league: 'USA / NFL',
        time: { day: 'Nov 07', time: '06:45 AM' },
        team1: 'Denver Broncos',
        team2: 'Las Vegas Raiders',
        score: '0 : 0',
        odds: ['1.25', '13', '4.6'],
    },
    {
        league: 'USA / NFL',
        time: { day: 'Nov 09', time: '08:00 PM' },
        team1: 'Indianapolis Colts',
        team2: 'Atlanta Falcons',
        score: '0 : 0',
        odds: ['1.42', '12', '3.15'],
    },
    {
        league: 'USA / NFL',
        time: { day: 'Nov 09', time: '11:30 PM' },
        team1: 'Miami Dolphins',
        team2: 'Buffalo Bills',
        score: '0 : 0',
        odds: ['4.4', '13', '1.26'],
    },
    {
        league: 'USA / NFL',
        time: { day: 'Nov 09', time: '11:30 PM' },
        team1: 'Minnesota Vikings',
        team2: 'Baltimore Ravens',
        score: '0 : 0',
        odds: ['2.8', '15', '1.52'],
    },
    {
        league: 'USA / NFL',
        time: { day: 'Nov 09', time: '11:30 PM' },
        team1: 'New York Jets',
        team2: 'Cleveland Browns',
        score: '0 : 0',
        odds: ['2.3', '11', '1.78'],
    },
];

const AmericanFootballIcon = ({ color }: { color: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="16" 
        height="16" 
        viewBox="0 0 24 24" 
        fill={color}
        stroke="white" 
        strokeWidth="1" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Z"></path>
        <path d="m15.5 9-4.5 7"></path>
        <path d="m8.5 9l4.5 7"></path>
        <path d="M16.5 13H18"></path>
        <path d="M6 13h1.5"></path>
    </svg>
);


const AmericanFootballEvents = () => {
  return (
    <>
    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 mt-4">
        <CardHeader className="p-2 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase">Upcoming Events</h3>
        </CardHeader>
        <CardContent className="p-0">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
            {upcomingEvents.map((event, index) => (
                 <div key={index} className="grid grid-cols-12 gap-4 items-center p-2 text-sm">
                    <div className="col-span-2 flex flex-col items-center justify-center text-xs text-center">
                        <span>{event.time.day}</span>
                        <span>{event.time.time}</span>
                    </div>

                    <div className="col-span-5">
                        <p className="text-xs text-gray-500 dark:text-gray-400">{event.league}</p>
                        <div className="flex items-center gap-2 mt-1">
                            <AmericanFootballIcon color="#34d399" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <AmericanFootballIcon color="#fb923c" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.team2}</span>
                        </div>
                    </div>

                    <div className="col-span-1 flex justify-center items-center">
                        <Star className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    </div>
                    
                    <div className="col-span-4 grid grid-cols-4 gap-2 text-center">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Score</span>
                            <div className="mt-1 h-8 w-full bg-gray-200 dark:bg-gray-700 rounded-sm flex items-center justify-center font-bold text-xs text-gray-800 dark:text-gray-200">
                                {event.score}
                            </div>
                        </div>
                        <div className="flex flex-col items-center col-span-3">
                            <span className="text-xs text-gray-500 dark:text-gray-400">1x2</span>
                            <div className="flex gap-1 w-full mt-1">
                                {event.odds.map((odd, i) => (
                                    <Button key={i} variant="outline" size="sm" className="flex-1 h-8 text-xs font-bold border-gray-300 dark:border-gray-600 bg-gray-800 text-white hover:bg-gray-700 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
                                    {odd ? odd : <Lock size={12} />}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </CardContent>
    </Card>
    <div className="text-center py-4">
        <Link href="#" className="text-sm font-bold text-blue-500 hover:underline">
            View all American Football upcoming events (7) &raquo;
        </Link>
    </div>
    </>
  );
};

export default AmericanFootballEvents;
