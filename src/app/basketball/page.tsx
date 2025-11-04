'use client';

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
import { Filter, ChevronDown, Pin, Play } from 'lucide-react';
import Link from 'next/link';
import SportsList from '@/components/home/SportsList';
import RightSidebar from '@/components/home/RightSidebar';

const BasketballIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M4.2 14.2l5.6-5.6" />
      <path d="M14.2 4.2l5.6 5.6" />
      <path d="M4.2 9.8l5.6 5.6" />
      <path d="M14.2 19.8l5.6-5.6" />
      <path d="M2 12h20" />
      <path d="M12 2v20" />
    </svg>
);


const BasketballPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const basketballEvents = [
    {
        name: 'Independiente Bkb vs. ITD Santa Tecla BKB',
        status: 'Upcoming',
        time: '06:45',
        icons: ['p'],
        live: false,
    },
    {
        name: 'LA Clippers vs. Miami Heat',
        status: 'In-Play',
        time: '09:00',
        icons: ['p'],
        live: true,
    },
    {
        name: 'Washington Huskies vs. Arkansas-Pine Bluff Golden Lions',
        status: 'In-Play',
        time: '09:30',
        icons: ['p'],
        live: true,
    },
    {
        name: 'Seoul SK Knights vs. KCC Egis',
        status: 'Upcoming',
        time: '15:30',
        icons: ['play', 'p'],
        live: false,
    },
    {
        name: 'Perth Lynx vs. Townsville Fire',
        status: 'Upcoming',
        time: '15:30',
        icons: ['p'],
        live: false,
    },
    {
        name: 'BK Uralmash Yekaterinburg vs. BC Samara',
        status: 'Upcoming',
        time: '17:30',
        icons: ['p'],
        live: false,
    },
    {
        name: 'AL Sharjah vs. AL Arabi (Qat)',
        status: 'Upcoming',
        time: '20:30',
        icons: [],
        live: false,
    },
    {
        name: 'Zenit-2 St Petersburg vs. BC Novosibirsk',
        status: 'Upcoming',
        time: '21:30',
        icons: ['p'],
        live: false,
    },
    {
        name: 'Turk Telekom vs. Panionios BC Athens',
        status: 'Upcoming',
        time: '21:30',
        icons: ['p'],
        live: false,
    }
  ];

  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_300px] gap-4">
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
                <div className="flex items-center gap-2">
                    <BasketballIcon />
                    <h3 className="font-bold text-sm">Basketball</h3>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                  <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                  <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
                  <Button variant="destructive" size="sm" className="h-6 px-2 text-xs rounded-sm">
                    <Filter size={12} className="mr-1" />
                    VIEW BY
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
                    {basketballEvents.map((event, index) => (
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
                                {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                <span>{event.time}</span>
                              </div>
                            </div>
                          </div>
                        </TableCell>
                         <TableCell colSpan={3}>
                           <div className="flex items-center justify-between">
                            <div className="flex justify-end items-center gap-1">
                              <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                              <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                            </div>
                            <div className="flex justify-center items-center gap-1">
                               <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                               <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                              <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold text-black">-</div>
                            </div>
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
         <aside className="hidden lg:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default BasketballPage;
