'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';
import Link from 'next/link';

const virtualEvents = [
  {
    league: 'Virtual Cricket / Virtual Cricket In-Play',
    time: { day: 'Today', time: '02:48 PM' },
    team1: 'Kolkata',
    team2: 'Mumbai',
    score: '36 : 0',
    odds: ['3.9', null, '1.25'],
  },
];

const upcomingEvents = [
    {
        league: 'South Africa / CSA Provincial T20 Knockout',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'Limpopo',
        team2: 'Northern Cape',
        score: '0 : 0',
        odds: ['2.72', null, '1.43'],
    },
    {
        league: 'South Africa / CSA Provincial T20 Knockout',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'Mpumalanga Rhinos',
        team2: 'Knights',
        score: '0 : 0',
        odds: ['2.68', null, '1.43'],
    },
    {
        league: 'International / First Class Series India A..',
        time: { day: 'Nov 06', time: '09:30 AM' },
        team1: 'India A',
        team2: 'South Africa A',
        score: '0 : 0',
        odds: ['1.46', '4.1', '4.75'],
    },
    {
        league: 'International / T20 Series Australia vs In..',
        time: { day: 'Nov 06', time: '01:45 PM' },
        team1: 'Australia',
        team2: 'India',
        score: '0 : 0',
        odds: ['2.06', null, '1.71'],
    },
     {
        league: 'International / ODI Series Pakistan vs. So..',
        time: { day: 'Nov 06', time: '03:30 PM' },
        team1: 'Pakistan',
        team2: 'South Africa',
        score: '0 : 0',
        odds: ['1.46', null, '2.6'],
    },
];

const TickIcon = ({ color }: { color: string }) => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 10 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1.5 4.5L3.5 6.5L8.5 1.5"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


const LiveEvents = () => {
  return (
    <>
    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
      <CardHeader className="p-2 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">Virtual Cricket events</h3>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <ChevronUp className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {virtualEvents.map((event, index) => (
            <div key={index} className="grid grid-cols-12 gap-4 items-center p-2 text-sm">
                <div className="col-span-2 flex flex-col items-center justify-center text-xs text-center">
                    <span>{event.time.day}</span>
                    <div className="flex items-center gap-1">
                        <span className="text-red-500 font-bold animate-pulse">((•))</span>
                        <span>{event.time.time}</span>
                    </div>
                </div>

                <div className="col-span-5">
                    <p className="text-xs text-gray-500 dark:text-gray-400">{event.league}</p>
                    <div className="flex items-center gap-2 mt-1">
                        <TickIcon color="#4CAF50" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                    </div>
                     <div className="flex items-center gap-2 mt-1">
                        <TickIcon color="#F44336" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">{event.team2}</span>
                    </div>
                </div>

                <div className="col-span-1 flex justify-center items-center">
                    <Star className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                </div>
                
                <div className="col-span-4 grid grid-cols-3 gap-2 text-center">
                    <div className="flex flex-col items-center">
                        <span className="text-xs text-gray-500 dark:text-gray-400">Score</span>
                        <div className="mt-1 h-8 w-full bg-gray-200 dark:bg-gray-700 rounded-sm flex items-center justify-center font-bold text-xs text-gray-800 dark:text-gray-200">
                            {event.score}
                        </div>
                    </div>
                    <div className="flex flex-col items-center col-span-2">
                         <span className="text-xs text-gray-500 dark:text-gray-400">1x2</span>
                         <div className="flex gap-1 w-full mt-1">
                            {event.odds.map((odd, i) => (
                                <Button key={i} variant="outline" size="sm" className="flex-1 h-8 text-xs font-bold border-gray-300 dark:border-gray-600 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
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
                            <TickIcon color="#4CAF50" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <TickIcon color="#F44336" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.team2}</span>
                        </div>
                    </div>

                    <div className="col-span-1 flex justify-center items-center">
                        <Star className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    </div>
                    
                    <div className="col-span-4 grid grid-cols-3 gap-2 text-center">
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-gray-500 dark:text-gray-400">Score</span>
                            <div className="mt-1 h-8 w-full bg-gray-200 dark:bg-gray-700 rounded-sm flex items-center justify-center font-bold text-xs text-gray-800 dark:text-gray-200">
                                {event.score}
                            </div>
                        </div>
                        <div className="flex flex-col items-center col-span-2">
                            <span className="text-xs text-gray-500 dark:text-gray-400">1x2</span>
                            <div className="flex gap-1 w-full mt-1">
                                {event.odds.map((odd, i) => (
                                    <Button key={i} variant="outline" size="sm" className="flex-1 h-8 text-xs font-bold border-gray-300 dark:border-gray-600 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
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
            View all Cricket upcoming events (13) &raquo;
        </Link>
    </div>
    </>
  );
};

export default LiveEvents;
