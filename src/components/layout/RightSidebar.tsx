import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

const RightSidebar = () => {
    const casinoImages = PlaceHolderImages.filter(img => img.id.startsWith("casino-"));
  return (
    <aside className="space-y-4">
      <Tabs defaultValue="betslip" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="betslip">Betslip</TabsTrigger>
          <TabsTrigger value="open-bets">Open Bets</TabsTrigger>
        </TabsList>
        <TabsContent value="betslip">
            <Card>
                <CardContent className="pt-6">
                    <p className="text-center text-sm text-muted-foreground">Click on the odds to add selections to the betslip.</p>
                    <form className="mt-4 space-y-4">
                        <div>
                            <label htmlFor="stake" className="text-sm font-medium">Stake</label>
                            <Input id="stake" type="number" placeholder="0.00" />
                        </div>
                        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Place Bet</Button>
                    </form>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="open-bets">
             <Card>
                <CardContent className="pt-6">
                    <p className="text-center text-sm text-muted-foreground">You have no open bets.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>

      <Card>
          <CardHeader>
              <CardTitle className="text-lg">Live Casino</CardTitle>
          </CardHeader>
          <CardContent>
              <div className="grid grid-cols-2 gap-2">
                  {casinoImages.map(image => (
                      <div key={image.id} className="relative aspect-[4/3] rounded-md overflow-hidden group cursor-pointer">
                           <Image src={image.imageUrl} alt={image.description} fill className="object-cover" data-ai-hint={image.imageHint} />
                           <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                               <p className="text-white font-bold text-sm">Play Now</p>
                           </div>
                      </div>
                  ))}
              </div>
          </CardContent>
      </Card>
    </aside>
  );
};

export default RightSidebar;
