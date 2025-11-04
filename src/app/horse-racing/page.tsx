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

const HorseRacingPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const racingEvents = [
    {
      name: 'Kembla Grange (AUS) 4th Nov',
      times: ['11:10', '11:50', '12:25'],
    },
    {
      name: 'Sunshine Coast (AUS) 4th Nov',
      times: ['11:14', '11:54', '12:30'],
    },
    {
      name: 'Darwin (AUS) 4th Nov',
      times: ['11:15', '11:55', '12:33'],
    },
    {
      name: 'Morphettville (AUS) 4th Nov',
      times: ['11:17', '11:57', '12:40'],
    },
    {
      name: 'Geraldton (AUS) 4th Nov',
      times: ['11:19'],
    },
    {
      name: 'Randwick (AUS) 4th Nov',
      times: ['11:20', '12:00', '12:35'],
    },
    {
      name: 'Gold Coast (AUS) 4th Nov',
      times: ['11:26', '12:06'],
    },
    {
      name: 'Ascot (AUS) 4th Nov',
      times: ['11:28', '12:08', '12:45', '13:20', '14:00', '14:40'],
    },
    {
      name: 'Canberra (AUS) 4th Nov',
      times: ['11:33', '12:12', '12:50'],
    },
    {
      name: 'Bunbury (AUS) 4th Nov',
      times: ['11:48', '12:18', '12:59', '13:30', '14:10', '14:50'],
    },
    {
      name: 'Wagga (AUS) 4th Nov',
      times: ['12:28', '13:02', '13:33', '14:03', '14:43'],
    },
    {
      name: 'Shepparton (AUS) 4th Nov',
      times: ['13:09', '13:46', '14:26', '15:03'],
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

            <div className="bg-slate-800 border border-slate-700 rounded-md">
              <div className="overflow-x-auto">
                <Table>
                  <TableBody>
                    {racingEvents.map((event, index) => (
                      <TableRow key={index} className="border-slate-700 hover:bg-slate-700/50">
                        <TableCell className="w-full py-3">
                          <div className="flex items-center gap-3 text-white">
                            <Tv size={20} className="text-gray-400" />
                            <span className="font-medium">{event.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="py-3">
                          <div className="flex items-center gap-2 justify-end">
                            {event.times.map(time => (
                              <Button
                                key={time}
                                variant="secondary"
                                size="sm"
                                className="h-7 px-3 text-xs bg-slate-600 text-white hover:bg-slate-500 border-slate-500"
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

export default HorseRacingPage;
