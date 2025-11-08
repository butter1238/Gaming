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
import { Filter, Pin } from 'lucide-react';
import Link from 'next/link';
import SportsList from '@/components/home/SportsList';
import RightSidebar from '@/components/home/RightSidebar';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

const IceHockeyIcon = () => (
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
      <path d="m22 5-1.5 2.5-1.5-2.5" />
      <path d="M19 12h-3" />
      <path d="m22 19-1.5-2.5-1.5 2.5" />
      <path d="M2.26 11.23c.83-2.14 2.22-3.66 4.24-4.57" />
      <path d="M5.44 5.44c1.79-1.42 4.1-2.06 6.56-1.87 3.52.28 6.38 2.1 8.2 4.66" />
      <path d="M21.74 12.77c-.83 2.14-2.22 3.66-4.24 4.57" />
      <path d="M18.56 18.56c-1.79 1.42-4.1 2.06-6.56 1.87-3.52-.28-6.38-2.1-8.2-4.66" />
      <path d="M10 11h.01" />
      <path d="M6 14h.01" />
    </svg>
);


const IceHockeyPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const firestore = useFirestore();
  const iceHockeyEventsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'ice-hockey-events') : null, [firestore]);
  const iceHockeyEventsQuery = useMemoFirebase(() => iceHockeyEventsCollectionRef ? query(iceHockeyEventsCollectionRef, orderBy('createdAt', 'desc')) : null, [iceHockeyEventsCollectionRef]);
  const { data: iceHockeyEvents, isLoading } = useCollection(iceHockeyEventsQuery);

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
                    <IceHockeyIcon />
                    <h3 className="font-bold text-sm">Ice Hockey</h3>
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
                     {isLoading && (
                        <TableRow>
                          <TableCell colSpan={5} className="text-center h-24">Loading events...</TableCell>
                        </TableRow>
                      )}
                      {!isLoading && iceHockeyEvents?.length === 0 && (
                         <TableRow>
                          <TableCell colSpan={5} className="text-center h-24">No ice hockey events found.</TableCell>
                        </TableRow>
                      )}
                    {iceHockeyEvents?.map((event) => (
                      <TableRow key={event.id}>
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
                                {event.status === 'In-Play' ? <span className="text-green-500 font-bold">In-Play</span> : <span>{event.status}</span>}
                                {event.icons?.includes('p') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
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

export default IceHockeyPage;
