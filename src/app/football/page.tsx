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
import { Filter, ChevronDown, Play, Pin } from 'lucide-react';
import Link from 'next/link';
import SportsList from '@/components/home/SportsList';

const FootballPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const footballEvents = [
    {
      name: 'Hadiah Hosanna FC v Ethiopian Medhin',
      status: 'In-Play',
      time: '12:15',
      icons: ['play', 'g'],
      odds: ['4', '4.6', '-', '-', '2.16', '2.48'],
      live: true,
    },
    {
      name: 'Ispe FC v Rakhine Utd',
      status: 'In-Play',
      time: '12:15',
      icons: ['play', 'g'],
      odds: ['1.24', '1.34', '-', '-', '12', '15'],
      live: true,
    },
    {
      name: 'Ayeyawady United v Mahar United FC',
      status: 'In-Play',
      time: '12:15',
      icons: ['play', 'g'],
      odds: ['1.76', '1.96', '-', '-', '5.5', '6.8'],
      live: true,
    },
    {
      name: 'Persijap Jepara v Malut United',
      status: 'In-Play',
      time: '12:15',
      icons: ['play', 'g'],
      odds: ['24', '0', '-', '-', '1.07', '1.17'],
      live: true,
    },
    {
      name: 'Turk Metal 1963 v Agri 1970 Spor',
      status: 'In-Play',
      time: '12:16',
      icons: ['play', 'g'],
      odds: ['3.2', '3.75', '-', '-', '2.4', '2.7'],
      live: true,
    },
    {
      name: 'Lugano v St Gallen',
      status: '12:29',
      time: '12:29',
      icons: ['c', 'g'],
      odds: ['0', '0', '-', '-', '0', '0'],
      live: false,
    },
    {
      name: 'Persijap Jepara vs. Malut United',
      status: 'In-Play',
      time: '14:00',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Perak FC vs. Kedah Darul Aman',
      status: 'In-Play',
      time: '14:15',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Ayeyawady United vs. Mahar Sagaing United FC',
      status: 'In-Play',
      time: '14:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Hadiya Hossana FC vs. Ethiopian Medhin',
      status: 'In-Play',
      time: '15:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Turk Metal 1963 vs. Agrispor 1970 SK',
      status: 'In-Play',
      time: '15:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Eyupspor vs. Antalyaspor',
      status: 'In-Play',
      time: '15:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'FC Olimpik vs. Pfk Aral',
      status: 'In-Play',
      time: '15:30',
      icons: ['p'],
      odds: ['-', '-', '-', '-', '-', '-'],
      live: true,
    },
    {
      name: 'Kerala Blasters FC v Hyderabad FC',
      status: '16:30',
      time: '16:30',
      icons: ['c', 'g'],
      odds: ['1.38', '1.42', '-', '-', '8.6', '11'],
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
                    <h3 className="font-bold text-sm">Football</h3>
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
                     {footballEvents.map((event, index) => (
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
                                  {event.icons.includes('c') && <span className="border border-blue-400 text-blue-400 text-[10px] font-bold px-1 rounded-sm">C</span>}
                                  {event.icons.includes('g') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">G</span>}
                                  {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                  <span>{event.time}</span>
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
                              <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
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

export default FootballPage;
