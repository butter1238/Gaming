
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
      name: 'La Tararudee v Tjen',
      status: 'In-Play',
      time: '17:07',
      icons: ['play', 'b', 's'],
      odds: ['7.6', '7.8', '-', '-', '1.15', '1.16'],
      live: true,
    },
    {
      name: 'Trungelliti v Mac McDonald',
      status: '17:10',
      time: '',
      icons: ['play'],
      odds: ['4.7', '5.4', '-', '-', '1.24', '1.27'],
      live: true,
    },
    {
      name: 'Al Shevchenko v Vi Sachko',
      status: '17:15',
      time: '',
      icons: ['play'],
      odds: ['3.5', '3.65', '-', '-', '1.38', '1.4'],
      live: true,
    },
    {
      name: 'B Harris v Van Assche',
      status: '17:15',
      time: '',
      icons: ['play'],
      odds: ['5.3', '5.8', '-', '-', '1.21', '1.23'],
      live: true,
    },
    {
      name: 'Bernet v Tirante',
      status: 'In-Play',
      time: '17:15',
      icons: ['play'],
      odds: ['1.04', '1.06', '-', '-', '17.5', '55'],
      live: true,
    },
    {
        name: 'ATP Paris 2025',
        status: '29/10/2025 04:30',
        time: '',
        icons: ['b'],
        odds: ['-', '-', '-', '-', '-', '-'],
        live: false,
    },
    {
        name: 'WTA FINALS RIYADH 2025 - WINNER',
        status: '29/10/2025 05:00',
        time: '',
        icons: ['b'],
        odds: ['-', '-', '-', '-', '-', '-'],
        live: false,
    },
    {
        name: 'Moro Canas v Giustino',
        status: '17:29',
        time: '',
        icons: ['play'],
        odds: ['-', '-', '-', '-', '-', '-'],
        live: true,
    },
     {
        name: 'Cilec vs. Queray',
        status: '17:32',
        time: '',
        icons: [],
        odds: ['-', '-', '-', '-', '-', '-'],
        live: false,
    },
    {
      name: 'Blancaneaux v Gombos',
      status: '17:00',
      time: '',
      icons: ['play'],
      odds: ['2.3', '2.38', '-', '-', '1.72', '1.77'],
      live: false,
    },
    {
      name: 'Gueymard Wayenburg v Gentzsch',
      status: '17:00',
      time: '',
      icons: ['play'],
      odds: ['1.86', '1.88', '-', '-', '2.14', '2.16'],
      live: false,
    },
    {
      name: 'Dzumhur v Fearnley',
      status: '17:30',
      time: '',
      icons: ['play', 'b'],
      odds: ['3', '3.05', '-', '-', '1.48', '1.49'],
      live: false,
    },
    {
      name: 'Errani S / Paolini J vs. Hsieh S / Ostapenko J',
      status: 'In-Play',
      time: '17:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Ug Blanchet v Le Tien',
      status: '17:40',
      time: '',
      icons: ['play', 'b'],
      odds: ['4.6', '4.8', '-', '-', '1.26', '1.28'],
      live: false,
    },
    {
      name: 'Ma Dodig v Mar ToPo',
      status: '18:10',
      time: '',
      icons: ['play'],
      odds: ['2', '2.06', '-', '-', '1.94', '1.99'],
      live: false,
    },
    {
      name: 'Durasovic v Martineau',
      status: '18:10',
      time: '',
      icons: ['play'],
      odds: ['2.44', '2.5', '-', '-', '1.66', '1.7'],
      live: false,
    },
    {
      name: 'Bertola v St Parker',
      status: '18:10',
      time: '',
      icons: ['play'],
      odds: ['1.58', '1.66', '-', '-', '2.52', '2.7'],
      live: false,
    },
    {
      name: 'Choinski, Jan vs. Sonego, Lorenzo',
      status: 'In-Play',
      time: '18:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Spizzirri v Djere',
      status: '18:30',
      time: '',
      icons: ['play', 'b'],
      odds: ['1.55', '1.56', '-', '-', '2.78', '2.82'],
      live: false,
    },
    {
      name: 'Choinski v Sonego',
      status: '18:30',
      time: '',
      icons: ['play', 'b'],
      odds: ['5', '5.1', '-', '-', '1.24', '1.25'],
      live: false,
    },
    {
      name: 'Kecmanovic v Majchrzak',
      status: '18:40',
      time: '',
      icons: ['play', 'b'],
      odds: ['2.14', '2.16', '-', '-', '1.86', '1.87'],
      live: false,
    },
    {
      name: 'CI Tabur v Al Kovacevic',
      status: '18:50',
      time: '',
      icons: ['play', 'b'],
      odds: ['2.72', '2.74', '-', '-', '1.57', '1.59'],
      live: false,
    },
    {
      name: 'Ce v Car Markus',
      status: '19:30',
      time: '',
      icons: ['play'],
      odds: ['1.22', '1.25', '-', '-', '5.1', '5.5'],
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



    