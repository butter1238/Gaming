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
import { Filter, Pin, Play } from 'lucide-react';
import Link from 'next/link';
import SportsList from '@/components/home/SportsList';
import RightSidebar from '@/components/home/RightSidebar';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

const KabaddiIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 text-white"
    >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="none" />
        <path d="M15.5 8.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM12.48 12.05l-1.03.95c-.32.29-.77.32-1.12.07l-2.7-1.95c-.47-.34-.6-1-.26-1.47l2.81-3.95c.34-.47 1-.6 1.47-.26l1.32.95L15.5 9.5l-2.19 3.07c-.36.5-.96.8-1.58.8h-.25zm-5.32.42l-1.42 1.42c-.39.39-.39 1.02 0 1.41l2.12 2.12c.39.39 1.02.39 1.41 0l1.42-1.42-3.53-3.53z"/>
        <path d="M10.5 15.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM15 13.5c-.82 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.68-1.5-1.5-1.5z"/>
    </svg>
);


const KabaddiPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const firestore = useFirestore();
  const kabaddiEventsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'kabaddi-events') : null, [firestore]);
  const kabaddiEventsQuery = useMemoFirebase(() => kabaddiEventsCollectionRef ? query(kabaddiEventsCollectionRef, orderBy('createdAt', 'desc')) : null, [kabaddiEventsCollectionRef]);
  const { data: kabaddiEvents, isLoading } = useCollection(kabaddiEventsQuery);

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
                    <KabaddiIcon />
                    <h3 className="font-bold text-sm">Kabaddi</h3>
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
                    {!isLoading && kabaddiEvents?.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-muted-foreground py-10">
                                No kabaddi events found.
                            </TableCell>
                        </TableRow>
                    ) : (
                        kabaddiEvents?.map((event) => (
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
                                  {event.icons?.includes('play') && <Play size={14} className="text-blue-400 fill-current" />}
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
                        ))
                    )}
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

export default KabaddiPage;
