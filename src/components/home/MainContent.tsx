import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Pin, Tv } from 'lucide-react';
import Link from 'next/link';

const MainContent = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const events = [
    {
      name: "ICC Women's Cricket World Cup",
      inPlay: true,
      time: '30/09/2025 15:00',
      isLive: true,
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Abbottabad Region v Sialkot Region',
      inPlay: true,
      time: '30/10/2025 10:00',
      isLive: false,
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Tamil Nadu v Vidarbha',
      inPlay: true,
      time: '09:30',
      isLive: true,
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Punjab v Goa',
      inPlay: true,
      time: '09:30',
      isLive: false,
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Nepal v USA',
      inPlay: true,
      time: '11:00',
      isLive: true,
      odds: ['2.26', '2.3', null, null, '1.78', '1.79'],
    },
    {
      name: 'VICTORIA T10 VS WESTERN AUSTRALIA T10',
      inPlay: true,
      time: '12:00',
      isLive: false,
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'North West Dragons W v Western Province W',
      inPlay: true,
      time: '13:30',
      isLive: true,
      odds: ['13.5', '21', null, null, '1.05', '1.08'],
    },
    {
      name: 'E Rajasthan v Uttar Pradesh',
      inPlay: false,
      time: '',
      isLive: false,
      odds: [null, null, null, null, null, null],
    },
  ];

  return (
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
        <div className="p-2 border-b flex justify-between items-center bg-gray-800 rounded-t-md">
            <h3 className="font-bold text-sm text-white">Highlights</h3>
            <div className="flex items-center gap-2 text-xs">
                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-600 rounded-sm">+ LIVE</Button>
                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-600 rounded-sm">+ VIRTUAL</Button>
                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-600 rounded-sm">+ PREMIUM</Button>
                <Button variant="destructive" size="sm" className="h-6 px-2 text-xs rounded-sm">VIEW BY</Button>
            </div>
        </div>
        <Tabs defaultValue="cricket" className="w-full">
          <TabsList className="w-full justify-start rounded-none bg-gray-800 p-0 m-0 overflow-x-auto hide-scrollbar">
            <TabsTrigger value="cricket" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Cricket</TabsTrigger>
            <TabsTrigger value="football" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Football</TabsTrigger>
            <TabsTrigger value="tennis" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Tennis</TabsTrigger>
            <TabsTrigger value="casino" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Casino</TabsTrigger>
            <TabsTrigger value="sports-book" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold whitespace-nowrap">Sports book</TabsTrigger>
            <TabsTrigger value="horse-racing" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold whitespace-nowrap">Horse Racing</TabsTrigger>
            <TabsTrigger value="greyhound-racing" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold whitespace-nowrap">Greyhound Racing</TabsTrigger>
            <TabsTrigger value="binary" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Binary</TabsTrigger>
            <TabsTrigger value="kabaddi" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Kabaddi</TabsTrigger>
            <TabsTrigger value="politics" className="rounded-none text-white data-[state=active]:text-white data-[state=active]:bg-black data-[state=active]:shadow-none px-4 py-2 text-sm font-bold">Politics</TabsTrigger>
          </TabsList>
          <TabsContent value="cricket">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="text-left w-[50%]">Game</TableHead>
                    <TableHead className="text-center">1</TableHead>
                    <TableHead className="text-center">X</TableHead>
                    <TableHead className="text-center">2</TableHead>
                    <TableHead className="text-center"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((event, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-left">
                        <div className="flex items-center gap-2">
                           <span className="text-green-500 text-lg">•</span>
                           <div>
                            <Link href="#" className="hover:underline">{event.name}</Link>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                {event.inPlay && <span className="text-green-500 font-bold">In-Play</span>}
                                {event.isLive && <Tv size={14} className="text-red-500"/>}
                                <span>{event.time}</span>
                            </div>
                           </div>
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
                      <TableCell className="text-center">
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                            <Pin size={16} />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MainContent;

    