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
  TableRow,
} from '@/components/ui/table';
import { Tv } from 'lucide-react';
import SportsList from '@/components/home/SportsList';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';

const GreyhoundIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-6 h-6 text-white"
  >
    <path
      d="M14.24,6.2C14.07,5.83,13.9,5.5,13.75,5.2C13.25,4.1,12.2,3.33,11,3C10.5,2.9,10,3,9.53,3.13C8.42,3.37,7.44,4,6.79,5C6.18,5.92,6,7.03,6.29,8.08L6.4,8.5C6.4,8.5,6.4,8.5,6.4,8.51C6.4,8.51,6.38,8.5,6.38,8.5C5,8.24,4.2,7,3.5,6.5C3.1,6.2,2.6,6,2,6C1.4,6,1,6.4,1,7C1,7.2,1.1,7.4,1.2,7.6C2.2,9.2,4.5,10.5,6.5,10.83L6.15,12.3C5.9,12.2,5.6,12,5.4,11.8C5,11.5,4.5,11.3,4,11.3C3.4,11.3,3,11.7,3,12.3C3,12.7,3.3,13,3.7,13.2L6.1,15.6L5.3,18.9C5.2,19.4,5.4,20,5.9,20.2C6.4,20.4,7,20.2,7.2,19.7L8.6,15.8L9.5,16.1L8.5,21.1C8.4,21.6,8.6,22.2,9.1,22.4C9.6,22.6,10.2,22.4,10.4,21.9L11.7,16.9L12.6,17.2L11.8,20.6C11.7,21.1,11.9,21.7,12.4,21.9C12.9,22.1,13.5,21.9,13.7,21.4L15.3,15.4L18.3,16.5C18.4,16.5,18.5,16.5,18.6,16.5C19.3,16.5,20,15.9,20,15.2V14.3C20.9,14,21.7,13.6,22.4,13.1C22.8,12.8,23,12.4,23,11.9C23,11.2,22.4,10.6,21.7,10.6C20.8,10.6,20,11.1,19.3,11.7C19.3,11.7,19.2,11.6,19.2,11.6L19,11.5C18.9,10.4,18.5,9.3,17.8,8.4C16.9,7.1,15.6,6.3,14.24,6.2Z"
      stroke="none"
    ></path>
  </svg>
);

const GreyhoundRacingPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const firestore = useFirestore();
  const racingEventsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'greyhound-racing-events') : null, [firestore]);
  const racingEventsQuery = useMemoFirebase(() => racingEventsCollectionRef ? query(racingEventsCollectionRef, orderBy('createdAt', 'desc')) : null, [racingEventsCollectionRef]);
  const { data: racingEvents, isLoading } = useCollection(racingEventsQuery);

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

             <div className="bg-slate-800 border border-slate-700 rounded-t-md p-2 flex items-center gap-2">
                <GreyhoundIcon />
                <h2 className="text-white font-bold text-lg">Greyhound Racing</h2>
            </div>
             <div className="bg-card border-x border-b border-slate-700 rounded-b-md">
                <div className="p-2 border-b border-slate-700">
                    <Button variant="secondary" className="bg-slate-700 text-white font-bold h-8 px-4">AU</Button>
                </div>
                <div className="overflow-x-auto">
                    <Table>
                    <TableBody>
                        {isLoading && (
                          <TableRow>
                            <TableCell colSpan={2} className="text-center h-24 text-white">Loading events...</TableCell>
                          </TableRow>
                        )}
                        {!isLoading && racingEvents?.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={2} className="text-center h-24 text-white">No greyhound racing events found.</TableCell>
                          </TableRow>
                        )}
                        {racingEvents?.map((event, index) => (
                        <TableRow key={index} className="border-slate-700 hover:bg-slate-800/50">
                            <TableCell className="w-[40%] py-3">
                            <div className="flex items-center gap-3 text-white">
                                <Tv size={20} className="text-gray-400" />
                                <span className="font-medium text-sm">{event.name}</span>
                            </div>
                            </TableCell>
                            <TableCell className="py-3">
                            <div className="flex items-center gap-2 justify-start flex-wrap">
                                {event.times.map((time: string) => (
                                <Button
                                    key={time}
                                    variant="secondary"
                                    size="sm"
                                    className="h-7 px-3 text-xs bg-slate-700 text-white hover:bg-slate-600 border-slate-600 border"
                                >
                                    {time}
                                </Button>
                                ))}
                            </div>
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

export default GreyhoundRacingPage;
