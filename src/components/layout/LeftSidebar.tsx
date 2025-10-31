import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { CircleDot, Shield, Spade, Star, Trophy } from "lucide-react";

const sports = [
  { name: "Cricket", icon: <Trophy className="h-4 w-4" />, count: 5 },
  { name: "Soccer", icon: <CircleDot className="h-4 w-4" />, count: 12 },
  { name: "Tennis", icon: <Shield className="h-4 w-4" />, count: 8 },
  { name: "Live Casino", icon: <Spade className="h-4 w-4" />, count: 20 },
];

const LeftSidebar = () => {
  return (
    <aside className="h-full flex flex-col bg-card text-card-foreground rounded-lg lg:shadow-sm lg:border">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Sports</h2>
      </div>
      <div className="p-2">
        <Input placeholder="Search Sports..." />
      </div>
      <div className="flex-grow overflow-y-auto">
        <Accordion type="multiple" className="w-full">
          <AccordionItem value="favorites">
            <AccordionTrigger className="px-4 py-2 text-base font-medium hover:no-underline">
                <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" /> Favorites
                </div>
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-1 pl-4">
                <li className="text-sm text-muted-foreground p-2">No favorites added yet.</li>
              </ul>
            </AccordionContent>
          </AccordionItem>
          {sports.map((sport) => (
            <AccordionItem value={sport.name} key={sport.name}>
              <AccordionTrigger className="px-4 py-2 text-base font-medium hover:no-underline">
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                        {sport.icon} {sport.name}
                    </div>
                    <Badge variant="secondary">{sport.count}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-1 pl-4">
                  <li className="text-sm p-2 hover:bg-muted rounded-md cursor-pointer">League 1</li>
                  <li className="text-sm p-2 hover:bg-muted rounded-md cursor-pointer">League 2</li>
                  <li className="text-sm p-2 hover:bg-muted rounded-md cursor-pointer">League 3</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </aside>
  );
};

export default LeftSidebar;
