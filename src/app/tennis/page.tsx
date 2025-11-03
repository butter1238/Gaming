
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

const TennisPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const tennisEvents = [
    {
      name: 'Iga Swiatek v E Rybakina',
      status: 'In-Play',
      time: '19:30',
      icons: ['play', 'b'],
      odds: ['1.76', '1.77', '-', '-', '2.28', '2.32'],
      live: true,
    },
    {
      name: 'Mpetshi Perricard v Vi Sachko',
      status: '19:40',
      time: '',
      icons: ['play', 'b'],
      odds: ['1.26', '1.27', '-', '-', '4.6', '4.8'],
      live: true,
    },
    {
      name: 'Nouza P / Rikl P vs. Hidalgo D / Trhac P',
      status: 'In-Play',
      time: '20:00',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Napolitano v Galarneau',
      status: '20:00',
      time: '',
      icons: ['play'],
      odds: ['3', '3.05', '-', '-', '1.48', '1.5'],
      live: true,
    },
    {
      name: 'Kadiri Hassani, Youssef vs. Browning, Tauheed',
      status: 'In-Play',
      time: '20:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Maftei, Mihnea vs. Wong, Avner',
      status: 'In-Play',
      time: '20:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'S Dhakshineswar v Qu Vandecasteele',
      status: '20:30',
      time: '',
      icons: ['play'],
      odds: ['1.1', '2.68', '-', '-', '1.6', '13'],
      live: true,
    },
    {
      name: 'Wiskandt v Coo Williams',
      status: '20:30',
      time: '',
      icons: ['play'],
      odds: ['2.1', '2.7', '-', '-', '1.58', '1.9'],
      live: false,
    },
    {
      name: 'Collarini v Ju Torres',
      status: '20:30',
      time: '',
      icons: ['play'],
      odds: ['1.66', '3.6', '-', '-', '1.39', '3.5'],
      live: false,
    },
    {
      name: 'Murkel Dellien v Gu Justo',
      status: '20:30',
      time: '',
      icons: [],
      odds: ['1.16', '1.63', '-', '-', '1.45', '8'],
      live: false,
    },
    {
      name: 'Kicker v Mena',
      status: '20:30',
      time: '',
      icons: ['play'],
      odds: ['1.33', '2.54', '-', '-', '1.65', '10.5'],
      live: true,
    },
    {
      name: 'G Topalova v Ber Bonardi',
      status: '21:00',
      time: '',
      icons: ['play'],
      odds: ['1.25', '1.28', '-', '-', '4.5', '5'],
      live: false,
    },
    {
      name: 'O Paldanius v Zeppieri',
      status: '21:00',
      time: '',
      icons: ['play'],
      odds: ['16.5', '21', '-', '-', '1.05', '1.07'],
      live: false,
    },
    {
      name: 'Ana Candiotto v Maria Urrutia',
      status: '21:00',
      time: '',
      icons: [],
      odds: ['2.84', '3.3', '-', '-', '1.44', '1.54'],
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
                    <h3 className="font-bold text-sm">Tennis</h3>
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
                      {tennisEvents.map((event, index) => (
                        <TableRow key={index} className={!event.live ? 'bg-gray-100 dark:bg-gray-800/20' : ''}>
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
                                  {event.icons.includes('b') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">B</span>}
                                   {event.icons.includes('s') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">S</span>}
                                   {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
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

export default TennisPage;
