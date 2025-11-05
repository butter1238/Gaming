'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';

const liveEvents = [
  {
    league: 'India / T20 Turmeric Capital Shield',
    time: { day: 'Today', time: '01:00 PM' },
    team1: 'Sports Hub Silchar',
    team2: 'Royal Rhinos',
    score: '87 : 125',
    odds: [null, null, '14'],
  },
  {
    league: 'International / T20 Series New Zealand vs...',
    time: { day: 'Today', time: '11:45 AM' },
    team1: 'New Zealand',
    team2: 'West Indies',
    score: '145 : 164',
    odds: ['11.5', null, null],
  },
  {
    league: 'International / ICC Cricket World Cup Leag...',
    time: { day: 'Today', time: '11:00 AM' },
    team1: 'United Arab Emirates',
    team2: 'Nepal',
    score: '0 : 239',
    odds: ['2.2', null, '1.62'],
  },
  {
    league: 'Pakistan / Quaid e-Azam Trophy',
    time: { day: 'Today', time: '10:30 AM' },
    team1: 'Lahore Region Whites',
    team2: 'Faisalabad Region',
    score: '179 : 6',
    odds: ['1.98', '3.2', '3.25'],
  },
];

const TickIcon = ({ color }: { color: string }) => (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 3L4.5 8.5L2 6" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);


const LiveEvents = () => {
  return (
    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
      <CardHeader className="p-2 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-red-500 font-bold text-xs animate-pulse">((•))</span>
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">LIVE EVENTS</h3>
        </div>
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <ChevronUp className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {liveEvents.map((event, index) => (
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
                                <Button key={i} variant="outline" size="sm" className="flex-1 h-8 text-xs font-bold border-gray-300 dark:border-gray-600 bg-gray-200/50 dark:bg-gray-700/50 hover:bg-gray-300/50 dark:hover:bg-gray-600/50" disabled={!odd}>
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
  );
};

export default LiveEvents;
