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
    <Card>
      <CardHeader className="flex-row items-center justify-between p-4 border-b">
        <div className="flex-1 min-w-0">
          <CardTitle className="text-base font-medium truncate">{team1} vs {team2}</CardTitle>
          <p className="text-xs text-muted-foreground truncate">{date} - {competition}</p>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          <Button variant="ghost" size="icon" className="w-8 h-8"><Info className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" className="w-8 h-8"><BarChart2 className="h-4 w-4" /></Button>
          <Button variant="ghost" size="icon" className="w-8 h-8"><Pin className="h-4 w-4" /></Button>
        </div>
      </CardHeader>
      <CardContent className="p-2 md:p-4">
        <div className="hidden md:grid grid-cols-12 text-center text-xs font-semibold text-muted-foreground mb-2">
          <div className="col-span-6"></div>
          <div className="col-span-3">BACK</div>
          <div className="col-span-3">LAY</div>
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
        <p className="col-span-12 md:col-span-6 text-left font-semibold text-sm">{name}</p>
        <div className="col-span-6 md:col-span-3 flex justify-center">
            <Button size="sm" className="bg-primary/20 text-primary hover:bg-primary/30 w-full font-bold">
                {backOdds}
            </Button>
        </div>
        <div className="col-span-6 md:col-span-3 flex justify-center">
            <Button size="sm" className="bg-destructive/20 text-destructive hover:bg-destructive/30 w-full font-bold">
                {layOdds}
            </Button>
        </div>
    </div>
);

export default MatchCard;
