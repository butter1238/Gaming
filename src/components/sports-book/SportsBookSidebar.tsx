'use client';

import { Button } from "@/components/ui/button"
import { Calendar, Circle, History, Search, Star, Trophy, Settings } from "lucide-react"
import Link from 'next/link';

const SportsBookSidebar = () => {
    
    const navItems = [
        { icon: <Calendar className="w-5 h-5"/>, label: "Events", active: true },
        { icon: <Circle className="w-5 h-5"/>, label: "Live" },
        { icon: <Star className="w-5 h-5"/>, label: "Favourite" },
    ];

    const secondaryNav = [
        { icon: <Settings className="w-5 h-5"/>, label: "My Bets" },
        { icon: <Calendar className="w-5 h-5"/>, label: "Results" },
        { icon: <Search className="w-5 h-5"/>, label: "Search" },
    ];

    const sports = [
        { name: 'Cricket', active: true },
        { name: 'Soccer' },
        { name: 'Tennis' },
        { name: 'American Football' },
        { name: 'Australian Rules' },
        { name: 'Basketball' },
        { name: 'Badminton' },
        { name: 'Boxing' },
        { name: 'Chess' },
        { name: 'Darts' },
        { name: 'Esports' },
        { name: 'Formula 1' },
    ];

    return (
        <aside className="bg-card text-card-foreground rounded-md w-full">
            <div className="p-2 space-y-1">
                <div className="grid grid-cols-3 gap-1">
                    {navItems.map(item => (
                        <Button key={item.label} variant={item.active ? 'secondary': 'ghost'} className={`flex flex-col items-center justify-center h-16 text-xs gap-1 ${item.active ? 'bg-slate-800 text-white' : 'bg-gray-100 dark:bg-gray-800'}`}>
                            {item.icon}
                            <span>{item.label}</span>
                        </Button>
                    ))}
                </div>
                 <div className="grid grid-cols-3 gap-1">
                    {secondaryNav.map(item => (
                        <Button key={item.label} variant="ghost" className="flex flex-col items-center justify-center h-16 text-xs gap-1 bg-gray-100 dark:bg-gray-800">
                            {item.icon}
                            <span>{item.label}</span>
                        </Button>
                    ))}
                </div>
            </div>

            <div className="p-2 border-t border-border">
                <h3 className="text-xs font-semibold text-muted-foreground mb-2">ALL SPORTS</h3>
                <ul>
                    {sports.map(sport => (
                        <li key={sport.name}>
                            <Link href="#">
                                <div className={`flex items-center gap-2 p-2 text-sm rounded-md cursor-pointer ${sport.active ? 'bg-slate-700 text-white' : 'hover:bg-muted/50'}`}>
                                    <Trophy className="w-4 h-4" />
                                    <span className="flex-grow">{sport.name}</span>
                                    <span>&gt;</span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

        </aside>
    )
}

export default SportsBookSidebar;
