import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pin, BarChart2, Info } from "lucide-react";

type MatchCardProps = {
  team1: string;
  team2: string;
  date: string;
  competition: string;
};

const MatchCard = ({ team1, team2, date, competition }: MatchCardProps) => {
  return (
    <Card className="rounded-none">
      <CardHeader className="flex-row items-center justify-between p-2 border-b bg-gray-100">
        <div className="flex-1 min-w-0">
          <CardTitle className="text-sm font-bold text-black">{team1} vs {team2}</CardTitle>
          <p className="text-xs text-gray-600 truncate">{date} - {competition}</p>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          <Button variant="ghost" size="icon" className="w-6 h-6"><Info className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" className="w-6 h-6"><BarChart2 className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" className="w-6 h-6"><Pin className="h-4 w-4" /></Button>
        </div>
      </CardHeader>
      <CardContent className="p-2">
        <div className="hidden md:grid grid-cols-12 text-center text-xs font-semibold text-gray-600 mb-2">
          <div className="col-span-6"></div>
          <div className="col-span-3 font-bold">BACK</div>
          <div className="col-span-3 font-bold">LAY</div>
        </div>
        <div className="space-y-2">
            <OddsRow name={team1} backOdds="1.85" layOdds="1.86" />
            <OddsRow name={team2} backOdds="2.50" layOdds="2.52" />
            <OddsRow name="The Draw" backOdds="3.50" layOdds="3.55" />
        </div>
      </CardContent>
    </Card>
  );
};

const OddsRow = ({ name, backOdds, layOdds }: { name: string, backOdds: string, layOdds: string }) => (
    <div className="grid grid-cols-12 items-center gap-2">
        <p className="col-span-12 md:col-span-6 text-left font-bold text-sm text-black">{name}</p>
        <div className="col-span-6 md:col-span-3 flex justify-center">
            <Button size="sm" className="bg-blue-300 text-black hover:bg-blue-400 w-full font-bold">
                {backOdds}
            </Button>
        </div>
        <div className="col-span-6 md:col-span-3 flex justify-center">
            <Button size="sm" className="bg-pink-200 text-black hover:bg-pink-300 w-full font-bold">
                {layOdds}
            </Button>
        </div>
    </div>
);

export default MatchCard;
