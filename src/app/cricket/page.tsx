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
import SportsList from '@/components/home/SportsList';

const CricketPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const cricketEvents = [
    {
      name: 'AFGHANISTAN T10 VS BANGLADESH T10',
      status: '11:00',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'United Arab Emirates v USA',
      status: 'In-Play',
      time: '11:00',
      icons: ['play', 'f', 'b'],
      odds: ['3.4', '3.6', '-', '-', '1.39', '1.41'],
      live: true,
    },
    {
      name: 'PUNJAB KINGS SUPER OVER VS RAJASTHAN ROYALS SUPER...',
      status: '11:15',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: "PRETORIA CAPITALS SUPER OVER VS DURBAN'S SUPER GIA...",
      status: '11:30',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Durban Super Giants SRL V Sunrisers Eastern Cape SRL',
      status: '11:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'GUJARAT TITANS SUPER OVER VS KOLKATA KNIGHT RIDERS ...',
      status: '11:45',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'SOUTH AFRICA T10 VS INDIA T10',
      status: '11:50',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'MELBOURNE STARS SUPER OVER VS MELBOURNE RENEGAD...',
      status: '12:00',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'INDIA T10 VS SOUTH AFRICA T10',
      status: '12:00',
      time: '',
      icons: ['gamepad'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'LONDON SPIRIT SUPER OVER VS WELSH FIRE SUPER OVER',
      status: '12:15',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Cyprus v Bulgaria',
      status: '12:30',
      time: '',
      icons: ['b'],
      odds: ['1.41', '1.54', '-', '-', '2.84', '3.45'],
      live: false,
    },
    {
      name: 'ROYAL CHALLENGERS BANGALORE SUPER OVER VS CHENN...',
      status: '12:30',
      time: '',
      icons: ['gamepad', 'b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Rajasthan Royals SRL V Delhi Capitals SRL',
      status: '12:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Guyana Amazon Warriors SRL V St Kitts And Nevis Patriots SRL',
      status: '16:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Otago SRL V Central Districts SRL',
      status: '17:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Punjab Kings SRL V Gujarat Titans SRL',
      status: '18:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Karachi Kings SRL V Multan Sultans SRL',
      status: '19:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Mumbai Indians SRL V Kolkata Knight Riders SRL',
      status: '21:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Jhang Union Eagles v Z Sports',
      status: '22:00',
      time: '',
      icons: ['b'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Sri Lanka SRL V New Zealand SRL',
      status: '23:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Joburg Super Kings SRL V Paarl Royals SRL',
      status: 'Tomorrow 01:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Adelaide Strikers SRL V Sydney Sixers SRL',
      status: 'Tomorrow 03:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Barbados Royals SRL V Trinbago Knight Riders SRL',
      status: 'Tomorrow 04:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Australia SRL V West Indies SRL',
      status: 'Tomorrow 05:30',
      time: '',
      icons: [],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: false,
    },
    {
      name: 'Pakistan v South Africa',
      status: 'Tomorrow 15:30',
      time: '',
      icons: ['b', 't'],
      odds: ['1.69', '1.7', '-', '-', '2.42', '2.46'],
      live: false,
    },
    {
      name: 'New Zealand v West Indies',
      status: '05/11/2025 11:45',
      time: '',
      icons: ['b', 't'],
      odds: ['1.44', '1.51', '-', '-', '2.98', '3.3'],
      live: false,
    },
  ];

  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
       <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-4">
        <aside className="hidden lg:block">
          <SportsList />
        </aside>
        <main>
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
                                  {event.icons.includes('t') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">T</span>}
                                  {event.icons.includes('gamepad') && <Gamepad size={14} className="text-blue-400" />}
                                  <span>{event.status !== 'In-Play' ? event.status : event.time}</span>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell className="p-0">
                            <div className="flex justify-end items-center gap-1">
                              {event.odds[0] !== '-' ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[0]} </Button> ) : ( <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
                              {event.odds[1] !== '-' ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[1]} </Button> ) : ( <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
                            </div>
                          </TableCell>
                          <TableCell className="p-0">
                            <div className="flex justify-center items-center gap-1">
                              {event.odds[2] !== '-' ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[2]} </Button> ) : ( <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
                              {event.odds[3] !== '-' ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[3]} </Button> ) : ( <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
                            </div>
                          </TableCell>
                          <TableCell className="p-0">
                            <div className="flex items-center gap-1">
                              {event.odds[4] !== '-' ? ( <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold"> {event.odds[4]} </Button> ) : ( <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
                              {event.odds[5] !== '-' ? ( <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold"> {event.odds[5]} </Button> ) : ( <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div> )}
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
          <div className="mt-8 text-xs text-muted-foreground">
            <hr className="mb-4" />
            <div className="flex justify-center items-center gap-4">
              <Link href="#" className="hover:underline">Privacy Policy</Link>
              <span>|</span>
              <Link href="#" className="hover:underline">KYC</Link>
              <span>|</span>
              <Link href="#" className="hover:underline">Terms and Conditions</Link>
              <span>|</span>
              <Link href="#" className="hover:underline">Rules and Regulations</Link>
              <span>|</span>
              <Link href="#" className="hover:underline">Responsible Gambling</Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CricketPage;
