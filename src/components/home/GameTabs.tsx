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
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="live">Live</TabsTrigger>
        <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
        <TabsTrigger value="highlights">Highlights</TabsTrigger>
      </TabsList>
      <TabsContent value="live">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mt-4">Live Events</h3>
          {matches.slice(0,2).map(match => (
            <MatchCard key={match.id} {...match} />
          ))}
        </div>
      </TabsContent>
      <TabsContent value="upcoming">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold mt-4">Upcoming Events</h3>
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
