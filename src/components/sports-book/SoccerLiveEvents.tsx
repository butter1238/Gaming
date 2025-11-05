'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ChevronUp, Star, Lock } from 'lucide-react';
import Link from 'next/link';

const SoccerBallTeamIcon = ({color}: {color: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={color} stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
);


const liveEvents = [
  {
    league: 'Japan / J3 League',
    time: { day: 'Today', time: '04:00 PM' },
    team1: 'Matsumoto Yamaga FC',
    team2: 'Tegevajaro Miyazaki',
    score: '0 : 0',
    odds: ['2.55', '3', '2.375'],
  },
  {
    league: 'Romania / Superliga, Women',
    time: { day: 'Today', time: '03:30 PM' },
    team1: 'Afk Csikszereda Miercurea Ciuc [W]',
    team2: 'FCS Feminin Politehnica Timisoara [W]',
    score: '0 : 0',
    odds: ['1.4', '4.333', '5.2'],
  },
    {
    league: 'Serbia / U19 League',
    time: { day: 'Today', time: '03:30 PM' },
    team1: 'Partizan Belgrad',
    team2: 'FK Vozdovac',
    score: '0 : 0',
    odds: ['1.62', '3.85', '4.45'],
  },
  {
    league: 'International Clubs / AFC Champions League..',
    time: { day: 'Today', time: '03:30 PM' },
    team1: 'Vissel Kobe',
    team2: 'Ulsan HD FC',
    score: '0 : 0',
    odds: ['1.28', '5.2', '10.12'],
  },
];

const upcomingEvents = [
    {
        league: 'Serbia / U19 League',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'FK Spartak Subotica',
        team2: 'FK Graficar',
        score: '0 : 0',
        odds: ['1.286', '5', '6.2'],
    },
    {
        league: 'Serbia / U19 League',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'FK IMT',
        team2: 'TSC Backa Topola',
        score: '0 : 0',
        odds: ['1.48', '4.1', '4.6'],
    },
    {
        league: 'International Youth / UEFA Youth League',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'SL Benfica',
        team2: 'Bayer 04 Leverkusen',
        score: '0 : 0',
        odds: ['1.24', '5.5', '7'],
    },
    {
        league: 'V-League 1',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'Ninh Binh FC',
        team2: 'Song Lam Nghe An',
        score: '0 : 0',
        odds: ['1.38', '4.2', '6.2'],
    },
    {
        league: 'Vietnam / V-League 1',
        time: { day: 'Today', time: '04:30 PM' },
        team1: 'SHB Da Nang',
        team2: 'Cong An TP Ho Chi Minh City FC',
        score: '0 : 0',
        odds: ['2.5', '2.95', '2.6'],
    }
];


const SoccerLiveEvents = () => {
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
                        <SoccerBallTeamIcon color="#34d399" />
                        <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                    </div>
                     <div className="flex items-center gap-2 mt-1">
                        <SoccerBallTeamIcon color="#fb923c" />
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
                                <Button key={i} size="sm" className="flex-1 h-8 text-xs font-bold bg-yellow-500 text-black hover:bg-yellow-600 disabled:opacity-100 disabled:bg-gray-700" disabled={!odd}>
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
                  <SoccerBallTeamIcon color="#34d399" />
                  <span className="font-bold text-gray-800 dark:text-gray-200">{event.team1}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <SoccerBallTeamIcon color="#fb923c" />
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
    <div className="text-center py-4">
        <Link href="#" className="text-sm font-bold text-blue-500 hover:underline">
            View all Soccer upcoming events (367) &raquo;
        </Link>
    </div>
    </>
  );
};

export default SoccerLiveEvents;
