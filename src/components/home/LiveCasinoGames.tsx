import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const LiveCasinoGames = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    img.id.startsWith('live-casino-')
  );

  const gameOrder = [
    'live-casino-muflis-teenpatti',
    'live-casino-live-teenpatti',
    'live-casino-andar-bahar',
    'live-casino-7-up-down',
    'live-casino-poker',
    'live-casino-six-player-poker',
    'live-casino-roulette',
    'live-casino-32-cards-casino',
  ];

  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));

  return (
    <div className="mt-4">
      <div className="bg-red-600 text-white font-bold p-2 text-left uppercase tracking-wider">
        Live Casino Games
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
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

export default LiveCasinoGames;
