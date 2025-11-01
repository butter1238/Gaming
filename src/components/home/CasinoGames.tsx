import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const CasinoGames = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    img.id.startsWith('casino-') && !img.id.startsWith('casino-1') && !img.id.startsWith('casino-2') && !img.id.startsWith('casino-3') && !img.id.startsWith('casino-4')
  );

  const gameOrder = [
    'casino-poker-20-20',
    'casino-poker-1-day',
    'casino-lucky-7',
    'casino-andar-bahar',
    'casino-teenpatti-one-day',
    'casino-test-teenpatti',
    'casino-2-card-teenpatti',
    'casino-muflis-teenpatti',
    'casino-live-teenpatti',
    'casino-32-cards',
    'casino-hi-low',
    'casino-baccarat',
    'casino-7-up-down',
    'casino-dragon-tiger',
    'casino-roulette',
    'casino-worli-matka',
  ];

  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));

  return (
    <div className="mt-4">
      <div className="bg-red-600 text-white font-bold p-2 text-left uppercase tracking-wider">
        Casino
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 mt-2">
        {sortedGameImages.map(image => (
          <Card key={image.id} className="overflow-hidden border-none rounded-md group bg-card">
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                />
              </div>
              <div className="p-2 text-left">
                <p className="text-sm font-semibold text-card-foreground truncate">{image.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CasinoGames;
