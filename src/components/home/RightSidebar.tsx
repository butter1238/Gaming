import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ChevronUp } from "lucide-react";

const RightSidebar = () => {
    const casinoImages = PlaceHolderImages.filter(img => img.id.startsWith("casino-"));
  return (
    <aside className="space-y-4">
      <Card>
        <CardHeader className="p-2 border-b flex-row items-center justify-between bg-card">
            <CardTitle className="text-sm font-bold">Open Bets</CardTitle>
            <Button variant="ghost" size="icon" className="h-6 w-6">
                <ChevronUp />
            </Button>
        </CardHeader>
        <CardContent className="p-0">
            <Input placeholder="Search" className="border-0 border-b rounded-none focus-visible:ring-0"/>
            <Tabs defaultValue="unmatched" className="w-full text-xs">
                <TabsList className="w-full justify-around rounded-none bg-card p-0 m-0 border-b">
                    <TabsTrigger value="matched" className="flex-1 rounded-none data-[state=active]:border-b-2 border-red-500 data-[state=active]:shadow-none text-xs bg-muted data-[state=active]:bg-card">Matched</TabsTrigger>
                    <TabsTrigger value="unmatched" className="flex-1 rounded-none data-[state=active]:border-b-2 border-red-500 data-[state=active]:shadow-none text-xs bg-muted data-[state=active]:bg-card">UnMatched</TabsTrigger>
                    <TabsTrigger value="fancy" className="flex-1 rounded-none data-[state=active]:border-b-2 border-red-500 data-[state=active]:shadow-none text-xs bg-muted data-[state=active]:bg-card">Fancy</TabsTrigger>
                </TabsList>
                <TabsContent value="matched">
                    <div className="p-2 text-center text-muted-foreground text-xs">You have no matched bets.</div>
                </TabsContent>
                <TabsContent value="unmatched">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow className="text-xs hover:bg-transparent">
                                    <TableHead>Selname</TableHead>
                                    <TableHead>Odds</TableHead>
                                    <TableHead>Stake</TableHead>
                                    <TableHead>Date/Time</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center text-muted-foreground text-xs h-24">
                                        You have no unmatched bets.
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </div>
                </TabsContent>
                <TabsContent value="fancy">
                     <div className="p-2 text-center text-muted-foreground text-xs">You have no fancy bets.</div>
                </TabsContent>
            </Tabs>
        </CardContent>
      </Card>
    </aside>
  );
};

export default RightSidebar;
