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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Filter, ChevronDown, Play, Gamepad, Pin } from 'lucide-react';
import Link from 'next/link';

const CricketPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const cricketEvents = [
    {
      name: 'Tamil Nadu v Vidarbha',
      status: 'In-Play',
      time: '01/11/2025 09:30',
      icons: ['play', 'f', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Punjab v Goa',
      status: 'In-Play',
      time: '01/11/2025 09:30',
      icons: ['play', 'p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Northern Brave v Wellington Firebirds',
      status: '03:00',
      time: '',
      icons: ['play', 'f', 'b'],
      odds: ['0', '0', '-', '-', '0', '0'],
      live: false,
    },
    {
      name: 'Canterbury Kings v Auckland Aces',
      status: 'In-Play',
      time: '03:00',
      icons: ['play', 'f', 'b'],
      odds: ['0', '1.01', '-', '-', '100', '0'],
      live: true,
    },
    {
      name: 'Otago Volts v Central Stags',
      status: 'In-Play',
      time: '03:00',
      icons: ['play', 'f', 'b'],
      odds: ['2.36', '2.64', '-', '-', '1.61', '1.73'],
      live: true,
    },
    {
      name: 'New South Wales Blues v Queensland Bulls',
      status: 'In-Play',
      time: '04:30',
      icons: ['play', 'f', 'b'],
      odds: ['2.54', '2.82', '-', '-', '1.54', '1.65'],
      live: true,
    },
    {
      name: 'Bangladesh U19 v Afghanistan U19',
      status: '08:30',
      time: '',
      icons: ['play', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Auckland SRL V Wellington SRL',
      status: 'In-Play',
      time: '09:30',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'AUSTRALIA T10 VS ENGLAND T10',
      status: 'In-Play',
      time: '10:10',
      icons: ['play', 'b', 'gamepad'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'BRISBANE HEAT SUPER OVER VS SYDNEY SIXERS SUPER OVER',
      status: 'In-Play',
      time: '10:30',
      icons: ['play', 'b', 'gamepad'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Bangladesh SRL V Afghanistan SRL',
      status: 'In-Play',
      time: '10:30',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'MI NEW YORK SUPER OVER VS TEXAS SUPER KINGS SUPER',
      status: '10:45',
      time: '',
      icons: ['b', 'gamepad'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'KARACHI KINGS SUPER OVER VS QUETTA GLADIATORS SUPE...',
      status: '11:00',
      time: '',
      icons: ['b', 'gamepad'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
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

        <div className="bg-card border rounded-md">
            <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white">
                <h3 className="font-bold text-sm">Cricket</h3>
                <div className="flex items-center gap-2 text-xs">
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                    <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
                    <Button variant="destructive" size="sm" className="h-6 px-2 text-xs rounded-sm">
                        <Filter size={12} className="mr-1" />
                        VIEW BY
                        <ChevronDown size={12} className="ml-1" />
                    </Button>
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
                    <TableHead className="text-center"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cricketEvents.map((event, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium text-left">
                        <div className="flex items-start gap-2">
                          <span
                            className={`${
                              event.live ? 'text-green-500' : 'text-gray-400'
                            } text-lg mt-1`}
                          >
                            •
                          </span>
                          <div>
                            <Link href="#" className="hover:underline">
                              {event.name}
                            </Link>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                              {event.status === 'In-Play' && <span className="text-green-500 font-bold">In-Play</span>}
                              {event.icons.includes('play') && <Play size={14} className="text-blue-400 fill-current" />}
                              {event.icons.includes('f') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">F</span>}
                              {event.icons.includes('b') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">B</span>}
                              {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                              {event.icons.includes('gamepad') && <Gamepad size={14} className="text-blue-400" />}
                              <span>{event.status !== 'In-Play' ? event.status : event.time}</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="p-0">
                        <div className="flex justify-end items-center gap-1">
                          {event.odds[0] ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[0]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
                          {event.odds[1] ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[1]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
                        </div>
                      </TableCell>
                      <TableCell className="p-0">
                        <div className="flex justify-center items-center gap-1">
                          {event.odds[2] ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[2]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
                          {event.odds[3] ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[3]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
                        </div>
                      </TableCell>
                      <TableCell className="p-0">
                        <div className="flex items-center gap-1">
                          {event.odds[4] ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[4]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
                          {event.odds[5] ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[5]} </Button> ) : ( <div className="h-8 w-16 bg-gray-700 rounded-md" /> )}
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
        </div>
      </div>
    </div>
  );
};

export default CricketPage;
