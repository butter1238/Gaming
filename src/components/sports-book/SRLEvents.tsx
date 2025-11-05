'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';
import Link from 'next/link';

const liveEvents = [
  {
    league: 'Simulated Reality League / Caribbean Premi...',
    time: { day: 'Today', time: '04:30 PM' },
    team1: 'St Kitts And Nevis Patriots SRL',
    team2: 'Trinbago Knight Riders SRL',
    score: '0 : 0',
    odds: ['2.12', null, '1.67'],
    type: 'cricket',
  },
  {
    league: 'Simulated Reality League / Pakistan Super ...',
    time: { day: 'Today', time: '03:30 PM' },
    team1: 'Karachi Kings SRL',
    team2: 'Lahore Qalandars SRL',
    score: '0 : 158',
    odds: ['7.6', null, '1.07'],
    type: 'cricket',
  },
  {
    league: 'Simulated Reality Women / SRL Fall Invitat...',
    time: { day: 'Today', time: '02:30 PM' },
    team1: 'Yastremska, Dayana (Srl) [W]',
    team2: 'Svitolina, Elina (Srl) [W]',
    score: '1 : 1',
    odds: ['4.63', null, '1.2'],
    type: 'tennis',
  },
];

const upcomingEvents = [
    {
        league: 'Simulated Reality League / Super Smash SRL',
        time: { day: 'Today', time: '05:30 PM' },
        team1: 'Wellington SRL',
        team2: 'Canterbury SRL',
        score: '0 : 0',
        odds: ['1.97', null, '1.78'],
    },
    {
        league: 'Simulated Reality League / Premier League ..',
        time: { day: 'Today', time: '06:30 PM' },
        team1: 'Kolkata Knight Riders SRL',
        team2: 'Sunrisers Hyderabad SRL',
        score: '0 : 0',
        odds: ['1.9', null, '1.84'],
    },
    {
        league: 'Simulated Reality League / Pakistan Super ...',
        time: { day: 'Today', time: '07:30 PM' },
        team1: 'Multan Sultans SRL',
        team2: 'Quetta Gladiators SRL',
        score: '0 : 0',
        odds: ['2.3', null, '1.58'],
    },
    {
        league: 'Simulated Reality League / Premier League ..',
        time: { day: 'Today', time: '09:30 PM' },
        team1: 'Lucknow Super Giants SRL',
        team2: 'Team B SRL',
        score: '0 : 0',
        odds: ['2.12', null, '1.67'],
    },
];

const CricketTickIcon = ({ color }: { color: string }) => (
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

const TennisBallIcon = ({ color }: { color: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={color} stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
);


const SRLEvents = () => {
  return (
    <>
    <Card className="bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
      <CardHeader className="p-2 border-b border-gray-200 dark:border-gray-700 flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
           <span className="text-red-500 font-bold animate-pulse text-lg">((•))</span>
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase">Live Events</h3>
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
                        {event.type === 'cricket' ? <CricketTickIcon color="#4CAF50" /> : <TennisBallIcon color="#34d399" />}
                        <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                    </div>
                     <div className="flex items-center gap-2 mt-1">
                        {event.type === 'cricket' ? <CricketTickIcon color="#F44336" /> : <TennisBallIcon color="#fb923c" />}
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
                                <Button key={i} size="sm" className="flex-1 h-8 text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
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
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <ChevronUp className="h-5 w-5" />
        </Button>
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
                  <CricketTickIcon color="#4CAF50" />
                  <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <CricketTickIcon color="#F44336" />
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
                      <Button key={i} size="sm" className="flex-1 h-8 text-xs font-bold bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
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
    </>
  );
};

export default SRLEvents;
