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
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';

const casinoCategories = [
  { name: 'DRAGON TIGER', icon: '/icons/dragon-tiger.svg' },
  { name: 'BACCARAT', icon: '/icons/baccarat.svg' },
  { name: 'SICBO', icon: '/icons/sicbo.svg' },
  { name: 'ROULETTE', icon: '/icons/roulette.svg' },
  { name: 'POKER', icon: '/icons/poker.svg' },
  { name: 'LUCKY7', icon: '/icons/lucky7.svg' },
  { name: 'ANDARBAHAR', icon: '/icons/andarbahar.svg' },
  { name: 'TEENPATTI', icon: '/icons/teenpatti.svg' },
  { name: '32CARDS', icon: '/icons/32cards.svg' },
  { name: 'OTHERS', icon: '/icons/others.svg' },
  { name: 'LOTTERY', icon: '/icons/lottery.svg' },
];

const casinoGames = [
  { id: 'recent-game-dragon-tiger', title: 'DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://images.unsplash.com/photo-1542035951-cb5a85553193?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjYXJkJTIwZ2FtZXxlbnwwfHx8fDE3NjcwODAwODR8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'card game' },
  { id: 'recent-game-dragon-tiger-lion', title: 'DRAGON TIGER LION', category: 'DRAGON TIGER', imageUrl: 'https://images.unsplash.com/photo-1646809014367-2c267bcba69f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxjYXJkJTIwZ2FtZXxlbnwwfHx8fDE3NjE4NTQyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'card game' },
  { id: 'recent-game-1-day-dragon-tiger', title: '1 DAY DRAGON TIGER', category: 'DRAGON TIGER', imageUrl: 'https://images.unsplash.com/photo-1501003878151-d3cb87799705?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjYXJkJTIwZ2FtZXxlbnwwfHx8fDE3NjE4NTQyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'card game' },
  { id: 'recent-game-baccarat-one-day', title: 'DRAGON TIGER 2', category: 'DRAGON TIGER', imageUrl: 'https://picsum.photos/seed/dt2/400/300', imageHint: 'dragon tiger' },
  { id: 'virtual-dtl-2020', title: '20-20 DTL', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://picsum.photos/seed/dtl2020/400/300', imageHint: 'virtual cards' },
  { id: 'virtual-dragon-tiger', title: 'Dragon Tiger', category: 'DRAGON TIGER', virtual: true, imageUrl: 'https://picsum.photos/seed/vdt/400/300', imageHint: 'virtual tiger' },
  { id: 'recent-game-baccarat', title: 'Baccarat', category: 'BACCARAT', imageUrl: 'https://images.unsplash.com/photo-1674645164141-00b6ef3047b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxiYWNjYXJhdCUyMGNhc2lub3xlbnwwfHx8fDE3NjcwODAwODR8MA&ixlib=rb-4.1.0&q=80&w=1080', imageHint: 'baccarat casino' },
  { id: 'recent-game-sic-bo', title: 'Sic-Bo', category: 'SICBO', imageUrl: 'https://images.unsplash.com/photo-1590308272905-e1a8b1555915?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxkaWNlJTIwY3JhcHN8ZW58MHx8fHwxNzYxODkwOTM2fDA&ixlib-rb-4.1.0&q=80&w=1080', imageHint: 'dice craps' },
  { id: 'recent-game-roulette', title: 'Roulette', category: 'ROULETTE', imageUrl: 'https://images.unsplash.com/photo-1627831389670-d20f5a01c536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyb3VsZXR0ZSUyMGNhc2lub3xlbnwwfHx8fDE3NjcwODAwODR8MA&ixlib-rb-4.1.0&q=80&w=1080', imageHint: 'roulette casino' },
];

const CasinoPage = () => {
  const carouselImages = PlaceHolderImages.filter(img =>
    img.id.startsWith('carousel-')
  );
  const [activeCategory, setActiveCategory] = useState('DRAGON TIGER');

  const filteredGames = casinoGames.filter(
    game => game.category === activeCategory
  );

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

        <div className="bg-slate-800 text-white p-2 text-sm font-bold">
          Int Casino
        </div>
        <div className="bg-slate-700 p-1 flex justify-between">
          {[...Array(16)].map((_, i) => (
            <div key={i} className="w-8 h-8 bg-slate-800 border border-slate-600"></div>
          ))}
        </div>

        <div className="bg-card border rounded-md">
          <div className="flex items-center justify-between border-b p-1 bg-gray-800">
             <Button variant="ghost" size="icon" className="h-6 w-6 text-white">◀</Button>
            <div className="flex-grow overflow-hidden">
                <div className="flex items-center justify-center gap-1">
                {casinoCategories.map(category => (
                    <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`flex flex-col items-center justify-center p-2 rounded-md w-24 h-20 text-xs font-bold transition-colors ${
                        activeCategory === category.name
                        ? 'bg-slate-600 text-white'
                        : 'bg-transparent text-gray-400 hover:bg-slate-700'
                    }`}
                    >
                    <div className="w-8 h-8 relative mb-1">
                      <Image src={category.icon} alt={category.name} fill className="object-contain" />
                    </div>
                    <span className="text-center">{category.name}</span>
                    </button>
                ))}
                </div>
            </div>
            <Button variant="ghost" size="icon" className="h-6 w-6 text-white">▶</Button>
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-900">
            {filteredGames.map(game => (
              <Card key={game.id} className="overflow-hidden border border-gray-700 rounded-md group bg-transparent">
                <CardContent className="p-0 relative">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={game.imageUrl}
                      alt={game.title}
                      fill
                      className="object-cover"
                      data-ai-hint={game.imageHint}
                    />
                    {game.virtual && <span className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded-sm font-bold">VIRTUAL</span>}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-slate-900/80 p-2 text-center">
                     <p className="text-sm font-bold text-white uppercase">{game.title}</p>
                    <Button variant="link" className="text-white p-0 h-auto font-bold text-xs">PLAY NOW</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default CasinoPage;
