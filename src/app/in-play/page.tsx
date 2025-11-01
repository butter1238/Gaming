import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const InPlayPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const events = [
    {
      name: "ICC Women's Cricket World Cup",
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Abbottabad Region v Sialkot Region',
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Tamil Nadu v Vidarbha',
      odds: ['1.98', '2.0', null, null, '1.98', '2.0'],
    },
  ];

  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="space-y-4">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {carouselImages.map(image => (
              <CarouselItem key={image.id}>
                <div className="relative aspect-[5/2] w-full">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    fill
                    className="object-cover rounded-md"
                    data-ai-hint={image.imageHint}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2 bg-black/50 text-white border-none hover:bg-black/70" />
          <CarouselNext className="right-2 bg-black/50 text-white border-none hover:bg-black/70" />
        </Carousel>

        <div className="flex gap-2">
          <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-md">
            EXCHANGE
          </Button>
          <Button variant="outline" className="w-full bg-sky-500 hover:bg-sky-600 border-sky-500 text-white font-bold rounded-md">
            SPORTSBOOK
          </Button>
        </div>

        <div className="bg-card border rounded-md">
            <Tabs defaultValue="in-play" className="w-full">
                <TabsList className="w-full justify-start rounded-t-md rounded-b-none bg-muted p-0 m-0 border-b">
                    <TabsTrigger value="in-play" className="flex-1 rounded-tl-md rounded-b-none data-[state=active]:bg-slate-700 data-[state=active]:text-white text-sm font-bold bg-muted data-[state=active]:shadow-none">In-Play</TabsTrigger>
                    <TabsTrigger value="today" className="flex-1 rounded-none text-sm font-bold bg-muted data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=active]:shadow-none">Today</TabsTrigger>
                    <TabsTrigger value="tomorrow" className="flex-1 rounded-tr-md rounded-b-none text-sm font-bold bg-muted data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=active]:shadow-none">Tomorrow</TabsTrigger>
                </TabsList>
                <TabsContent value="in-play">
                    <div className="bg-card border-t-0 rounded-b-md">
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white">
                            <h3 className="font-bold text-sm">Cricket</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="text-left w-[50%]"></TableHead>
                                    <TableHead className="text-center">1</TableHead>
                                    <TableHead className="text-center">X</TableHead>
                                    <TableHead className="text-center">2</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {events.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-center gap-2">
                                            {event.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                        {event.odds[0] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[0]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[1] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[1]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                        {event.odds[2] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[2]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[3] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[3]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                        {event.odds[4] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[4]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[5] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[5]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="today">
                    <div className="bg-card border-t-0 rounded-b-md">
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white">
                            <h3 className="font-bold text-sm">Cricket</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <Table>
                                <TableHeader>
                                <TableRow className="hover:bg-transparent">
                                    <TableHead className="text-left w-[50%]"></TableHead>
                                    <TableHead className="text-center">1</TableHead>
                                    <TableHead className="text-center">X</TableHead>
                                    <TableHead className="text-center">2</TableHead>
                                </TableRow>
                                </TableHeader>
                                <TableBody>
                                {events.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-center gap-2">
                                            {event.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                        {event.odds[0] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[0]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[1] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[1]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                        {event.odds[2] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[2]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[3] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[3]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                        {event.odds[4] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[4]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        {event.odds[5] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[5]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                                        </div>
                                    </TableCell>
                                    </TableRow>
                                ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
};

export default InPlayPage;
