'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';
import Link from 'next/link';

const TennisBallIcon = ({ color }: { color: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={color} stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
);

const liveEvents = [
  {
    league: 'UTR Women / UTR PTT Trnava Women 03',
    time: { day: 'Today', time: '04:10 PM' },
    player1: 'Ustic, Maria [W]',
    player2: 'Sulcova, Vanesa [W]',
    score: '0 : 0',
    odds: ['1.727', null, '1.94'],
  },
  {
    league: 'ATP Challenger Taipei, Chinese Taipei Men ..',
    time: { day: 'Today', time: '04:10 PM' },
    player1: 'Oberleitner N / Vrbensky M',
    player2: 'Hsu Y H / Huang T-H',
    score: '0 : 0',
    odds: ['1.92', null, '1.85'],
  },
  {
    league: 'UTR Men / UTR PTT Carvoeiro Men +H 06',
    time: { day: 'Today', time: '04:00 PM' },
    player1: 'Tarrio Ponte, Ander',
    player2: 'Tarasevich, Uladzislau',
    score: '0 : 0',
    odds: ['5.6', null, '1.083'],
  },
   {
    league: 'UTR Men / UTR PTT Carvoeiro Men +H 06',
    time: { day: 'Today', time: '04:00 PM' },
    player1: 'Calzi, Raphael',
    player2: 'Curras Abasolo, Tomas',
    score: '0 : 0',
    odds: ['5', null, '1.118'],
  },
  {
    league: 'UTR Women / UTR PTT Carvoeiro Women +H 06',
    time: { day: 'Today', time: '04:00 PM' },
    player1: 'Simes, Ashleigh [W]',
    player2: 'Yersh, Kseniya [W]',
    score: '0 : 0',
    odds: ['2.45', null, '1.444'],
  },
];

const upcomingEvents = [
    {
        league: 'UTR PTT Trnava Men 02',
        time: { day: 'Today', time: '04:20 PM' },
        player1: 'de Jonge, Daniel',
        player2: 'Kawanak, Haru',
        score: '0 : 0',
        odds: ['1.006', null, '9.5'],
    },
    {
        league: 'UTR PTT Trnava Men 02',
        time: { day: 'Today', time: '04:25 PM' },
        player1: 'Postolka, Roman',
        player2: 'Prechtel, Sebastian',
        score: '0 : 0',
        odds: ['3.5', null, '1.222'],
    },
    {
        league: 'ITF Men M15 Monastir',
        time: { day: 'Today', time: '04:30 PM' },
        player1: 'Gomez, Juan Sebastian',
        player2: 'Martinez, Mirko',
        score: '0 : 0',
        odds: ['1.5', null, '2.5'],
    },
    {
        league: 'ITF Women W15 Monastir',
        time: { day: 'Today', time: '04:35 PM' },
        player1: 'Eala, Alexandra',
        player2: 'Sun, Liran',
        score: '0 : 0',
        odds: ['1.2', null, '4.0'],
    },
    {
        league: 'ATP Challenger Prostejov, Czech Republic Men',
        time: { day: 'Today', time: '04:40 PM' },
        player1: 'Vesely, Jiri',
        player2: 'Kolar, Zdenek',
        score: '0 : 0',
        odds: ['1.8', null, '1.9'],
    },
    {
        league: 'WTA 125K Makarska, Croatia Women',
        time: { day: 'Today', time: '04:45 PM' },
        player1: 'Siniakova, Katerina',
        player2: 'Sherif, Mayar',
        score: '0 : 0',
        odds: ['1.4', null, '2.8'],
    },
];

const TennisLiveEvents = () => {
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
                            <TennisBallIcon color="#34d399" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.player1}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                            <TennisBallIcon color="#fb923c" />
                            <span className="font-bold text-gray-800 dark:text-gray-200">{event.player2}</span>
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
        <div className="text-center py-4">
            <Link href="#" className="text-sm font-bold text-blue-500 hover:underline">
                View all Tennis live events (10) &raquo;
            </Link>
        </div>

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
                                <TennisBallIcon color="#34d399" />
                                <span className="font-bold text-gray-800 dark:text-gray-200">{event.player1}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                                <TennisBallIcon color="#fb923c" />
                                <span className="font-bold text-gray-800 dark:text-gray-200">{event.player2}</span>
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

export default TennisLiveEvents;
