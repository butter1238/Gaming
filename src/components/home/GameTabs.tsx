import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MatchCard from "./MatchCard";

const GameTabs = () => {
  const matches = [
    { id: 1, team1: 'India', team2: 'Australia', date: 'Today, 14:00', competition: 'Cricket World Cup' },
    { id: 2, team1: 'Manchester United', team2: 'Liverpool', date: 'Today, 16:30', competition: 'Premier League' },
    { id: 3, team1: 'Novak Djokovic', team2: 'Carlos Alcaraz', date: 'Tomorrow, 10:00', competition: 'Wimbledon Final' },
    { id: 4, team1: 'Pakistan', team2: 'England', date: 'Upcoming', competition: 'T20 Series' },
  ];

  return (
    <Tabs defaultValue="live">
      <TabsList className="grid w-full grid-cols-3 bg-gray-200">
        <TabsTrigger value="live" className="data-[state=active]:bg-gray-400 data-[state=active]:text-white">Live</TabsTrigger>
        <TabsTrigger value="upcoming" className="data-[state=active]:bg-gray-400 data-[state=active]:text-white">Upcoming</TabsTrigger>
        <TabsTrigger value="highlights" className="data-[state=active]:bg-gray-400 data-[state=active]:text-white">Highlights</TabsTrigger>
      </TabsList>
      <TabsContent value="live">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold mt-1 p-2 bg-gray-200 text-black">Live Events</h3>
          {matches.slice(0,2).map(match => (
            <MatchCard key={match.id} {...match} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="upcoming">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold mt-1 p-2 bg-gray-200 text-black">Upcoming Events</h3>
          {matches.slice(2,4).map(match => (
            <MatchCard key={match.id} {...match} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="highlights">
        <div className="text-center py-10 text-muted-foreground">
          <p>No highlights available at the moment.</p>
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default GameTabs;
