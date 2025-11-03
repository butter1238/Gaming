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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Pin, Play, Tv, Filter, ChevronDown } from 'lucide-react';
import Link from 'next/link';

const InPlayPage = () => {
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

  const footballEvents = [
    { name: 'Villarreal v Rayo Vallecano', time: '12:06', odds: ['1.74', '1.75', null, null, '5.7', '5.8'], icons: ['play', 'b', 'g'] },
    { name: 'Hertha Berlin v Dynamo Dresden', time: '12:07', odds: ['1.4', '1.42', null, null, '11.5', '12.5'], icons: ['play', 'b', 'g'] },
    { name: 'Nurnberg v Braunschweig', time: '12:07', odds: ['1.38', '1.4', null, null, '12.5', '13.5'], icons: ['play', 'b', 'g'] },
    { name: 'Karlsruhe v Schalke 04', time: '12:07', odds: ['3.7', '3.8', null, null, '2.72', '2.76'], icons: ['play', 'b', 'g'] },
    { name: 'West Brom v Sheff Wed', time: '12:10', odds: ['1.53', '1.54', null, null, '8', '8.2'], icons: ['play', 'b', 'g'] },
    { name: 'Norwich v Hull', time: '12:10', odds: ['2.06', '2.12', null, null, '3.8', '3.9'], icons: ['play', 'b', 'g'] },
    { name: 'Leicester v Blackburn', time: '12:12', odds: ['1.96', '1.97', null, null, '4.9', '5'], icons: ['g'] },
    { name: 'Calcio Avellino SSD v Reggiana', time: '12:14', odds: ['2.8', '2.98', null, null, '4.7', '5.2'], icons: ['g'] },
    { name: 'Bali Utd Pusam v Persib Bandung', time: '12:15', odds: ['4.3', '22', null, null, '1.68', '2.54'], icons: ['g'] },
    { name: 'Falkenbergs v Vasteras SK', time: '12:15', odds: ['5.7', '5.9', null, null, '1.96', '2.02'], icons: ['g'] },
    { name: 'Chelsea (W) v London City Lionesses', time: '12:15', odds: ['1.11', '1.13', null, null, '46', '65'], icons: ['g'] },
    { name: 'Orgryte v Kalmar FF', time: '12:15', odds: ['6.2', '6.8', null, null, '1.65', '1.69'], icons: ['g'] },
    { name: 'Reading U21 v Fulham U21', time: '12:16', odds: ['4.2', '4.4', null, null, '2', '2.06'], icons: ['g'] },
  ];

  const tennisEvents = [
    { name: 'ATP Paris 2025', time: '29/10/2025 04:30', odds: [null, null, null, null, null, null], icons: ['b'] },
    { name: 'WTA FINALS RIYADH 2025 - WINNER', time: '29/10/2025 05:00', odds: [null, null, null, null, null, null], icons: ['b'] },
    { name: 'La Tararudee v Tjen', time: '17:07', odds: ['7.6', '7.8', null, null, '1.15', '1.16'], icons: ['play', 'b', 's'] },
    { name: 'Trungelliti v Mac McDonald', time: '17:10', odds: ['4.7', '5.4', null, null, '1.24', '1.27'], icons: ['play'] },
    { name: 'Al Shevchenko v Vi Sachko', time: '17:15', odds: ['3.5', '3.65', null, null, '1.38', '1.4'], icons: ['play'] },
    { name: 'B Harris v Van Assche', time: '17:15', odds: ['5.3', '5.8', null, null, '1.21', '1.23'], icons: ['play'] },
    { name: 'Bernet v Tirante', time: '17:15', odds: ['1.04', '1.06', null, null, '17.5', '55'], icons: ['play'] },
    { name: 'Moro Canas v Giustino', time: '17:29', odds: ['0', '0', null, null, '0', '0'], icons: ['play'] },
    { name: 'Cilec vs. Queray', time: '17:32', odds: [null, null, null, null, null, null], icons: [] },
    { name: 'Paris, Tom vs. Echargui, Moez', time: '17:50', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Muroy vs. Andorsen', time: '18:00', odds: [null, null, null, null, null, null], icons: [] },
    { name: 'Tararudee, Lanlana vs. Tjen, Janice', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Bernet, Henry vs. Tirante, Thiago Agustin', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
  ];

  const politicsEvents = [
    { name: 'Bihar Election 2025', time: '30/11/2025 22:30', odds: [null, null, null, null, null, null], icons: ['f'] },
  ];

  const basketballEvents = [
    { name: 'Enisey Krasnoyarsk vs. Zenit Saint Petersburg', time: '16:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Yalova VIP Genclik vs. Edirne Dsi', time: '16:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'ZKK Crvena Zvezda vs. ZKK Duga Sabac', time: '17:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Portimonense SC vs. CAB Madeira', time: '17:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Darussafaka vs. Final Spor', time: '17:15', odds: [null, null, null, null, null, null], icons: [] },
    { name: 'Kecioren Belediyesi Baglum vs. Eskisehir Birey Koleji', time: '17:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Canakkale Belediyespor vs. Fenerbahce SK', time: '17:30', odds: [null, null, null, null, null, null], icons: [] },
    { name: 'Tesvikiye SK vs. Abb Egospor', time: '17:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Kutahya Belediye vs. Beylikduzu Basket', time: '17:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Turk Telekom vs. Galatasaray SK', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Athinaikos vs. Mgs Panseraikos', time: '18:00', odds: [null, null, null, null, null, null], icons: [] },
  ];

  const baseballEvents = [
    { name: 'Texas Rangers vs. Tampa Bay Rays', time: '17:52', odds: [null, null, null, null, null, null], icons: [] },
  ];

  const tableTennisEvents = [
    { name: 'Hashimoto, Honoka vs. Joo, Cheonhui', time: '17:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Svoboda, Vladimir vs. Kocvara, Tomas', time: '17:50', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Chlumsky, Petr vs. Kocvara, Martin', time: '17:55', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Mista Sylwester vs. Malecha, Maciej', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Zochniak, Jakub vs. Kujawa, Filip', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Jonas, Martin vs. Malek, Lukas', time: '18:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Golebiowski, Mateusz vs. Petas, Kacper', time: '18:05', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Sulkowski, Karol vs. Skura, Eryk', time: '18:15', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Gaik, Krystian vs. Nagel, Kacper', time: '18:15', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Lee, Sangsu vs. Jang, Woojin', time: '18:15', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Pour, Lukas vs. Urban, Roman', time: '18:20', odds: [null, null, null, null, null, null], icons: ['p'] },
  ];

  const volleyballEvents = [
    { name: 'Team A vs. Team B', time: '18:30', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Another Match', time: '19:00', odds: [null, null, null, null, null, null], icons: ['p'] },
  ];

  const iceHockeyEvents = [
    { name: 'Rangers vs. Kings', time: '19:00', odds: [null, null, null, null, null, null], icons: ['p'] },
    { name: 'Maple Leafs vs. Canadiens', time: '19:30', odds: [null, null, null, null, null, null], icons: ['p'] },
  ];

  const rugbyEvents = [
    { name: 'All Blacks vs. Springboks', time: '20:00', odds: [null, null, null, null, null, null], icons: [] },
  ];
  
  const futsalEvents = [
    { name: 'Brazil vs. Spain', time: '20:30', odds: [null, null, null, null, null, null], icons: [] },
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

        <div className="flex gap-2">
          <Button className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-md">
            EXCHANGE
          </Button>
          <Button variant="outline" className="w-full bg-sky-500 hover:bg-sky-600 border-sky-500 text-white font-bold rounded-md">
            SPORTSBOOK
          </Button>
        </div>

        <div className="bg-card border rounded-md">
            <Tabs defaultValue="in-play" className="w-full">
                <TabsList className="w-full justify-start rounded-t-md rounded-b-none bg-muted p-0 m-0 border-b">
                    <TabsTrigger value="in-play" className="flex-1 rounded-tl-md rounded-b-none data-[state=active]:bg-slate-700 data-[state=active]:text-white text-sm font-bold bg-muted data-[state=active]:shadow-none">In-Play</TabsTrigger>
                    <TabsTrigger value="today" className="flex-1 rounded-none text-sm font-bold bg-muted data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=active]:shadow-none">Today</TabsTrigger>
                    <TabsTrigger value="tomorrow" className="flex-1 rounded-tr-md rounded-b-none text-sm font-bold bg-muted data-[state=active]:bg-slate-700 data-[state=active]:text-white data-[state=active]:shadow-none">Tomorrow</TabsTrigger>
                </TabsList>
                <TabsContent value="in-play">
                    <div className="bg-card border-t-0 rounded-b-md space-y-2">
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
                         <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Football</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('play') && <Play size={14} className="text-blue-400 fill-current" />}
                                                    {event.icons.includes('b') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">B</span>}
                                                    {event.icons.includes('g') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">G</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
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
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Tennis</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('play') && <Play size={14} className="text-blue-400 fill-current" />}
                                                    {event.icons.includes('b') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">B</span>}
                                                    {event.icons.includes('s') && <span className="bg-green-500 text-white text-[10px] font-bold px-1 rounded-sm">S</span>}
                                                    {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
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

                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Politics</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {politicsEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('f') && <span className="bg-blue-400 text-white text-[10px] font-bold px-1 rounded-sm">F</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                        
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Basketball</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                        
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Baseball</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {baseballEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                        
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Table Tennis</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {tableTennisEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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

                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Volleyball</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {volleyballEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                        
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Ice Hockey</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {iceHockeyEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    {event.icons.includes('p') && <span className="bg-purple-500 text-white text-[10px] font-bold px-1 rounded-sm">P</span>}
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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

                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Rugby</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {rugbyEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                        
                        <div className="p-2 border-b flex justify-between items-center bg-slate-800 text-white mt-2">
                            <h3 className="font-bold text-sm">Futsal</h3>
                            <div className="flex items-center gap-2 text-xs">
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ LIVE</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ VIRTUAL</Button>
                                <Button variant="outline" size="sm" className="h-6 px-2 text-xs bg-gray-700 text-white hover:bg-gray-600 border-gray-500 rounded-full">+ PREMIUM</Button>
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
                                {futsalEvents.map((event, index) => (
                                    <TableRow key={index}>
                                    <TableCell className="font-medium text-left">
                                        <div className="flex items-start gap-2">
                                            <span className="text-green-500 text-lg mt-1">•</span>
                                            <div>
                                                <Link href="#" className="hover:underline">{event.name}</Link>
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                                    <span>{event.time}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-end items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex justify-center items-center gap-1">
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                            <div className="h-8 w-16 bg-gray-700 rounded-md" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="p-0">
                                        <div className="flex items-center gap-1">
                                            <div className="h-8 w-16 bg-sky-200 rounded-md flex items-center justify-center font-bold">-</div>
                                            <div className="h-8 w-16 bg-rose-200 rounded-md flex items-center justify-center font-bold">-</div>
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
                </TabsContent>
                <TabsContent value="today">
                    {/* Content for Today tab can be added here */}
                </TabsContent>
                 <TabsContent value="tomorrow">
                    {/* Content for Tomorrow tab can be added here */}
                </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
};

export default InPlayPage;
