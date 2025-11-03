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
import { Filter, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const CricketPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );

  const cricketEvents = [
    {
      name: "ICC Women's Cricket World Cup",
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Abbottabad Region v Sialkot Region',
      odds: [null, null, null, null, null, null],
    },
    {
      name: 'Tamil Nadu v Vidarbha',
      odds: ['1.98', '2.0', null, null, '1.98', '2.0'],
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
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {cricketEvents.map((event, index) => (
                        <TableRow key={index}>
                        <TableCell className="font-medium text-left">
                            <div className="flex items-center gap-2">
                                {event.name}
                            </div>
                        </TableCell>
                        <TableCell className="p-0">
                            <div className="flex justify-end items-center gap-1">
                            {event.odds[0] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[0]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            {event.odds[1] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[1]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            </div>
                        </TableCell>
                        <TableCell className="p-0">
                            <div className="flex justify-center items-center gap-1">
                            {event.odds[2] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[2]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            {event.odds[3] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[3]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            </div>
                        </TableCell>
                        <TableCell className="p-0">
                            <div className="flex items-center gap-1">
                            {event.odds[4] ? <Button variant="outline" className="bg-sky-200 hover:bg-sky-300 h-8 w-16 text-black font-bold">{event.odds[4]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            {event.odds[5] ? <Button variant="outline" className="bg-rose-200 hover:bg-rose-300 h-8 w-16 text-black font-bold">{event.odds[5]}</Button> : <div className="h-8 w-16 bg-gray-700 rounded-md" />}
                            </div>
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
