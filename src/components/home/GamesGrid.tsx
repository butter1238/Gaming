import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const GamesGrid = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    ['game-aviator', 'game-mines', 'game-bombay-live', 'game-color-prediction'].includes(img.id)
  );

  const gameOrder = ['game-aviator', 'game-mines', 'game-bombay-live', 'game-color-prediction'];
  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));


  return (
    <div className="mt-2">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {sortedGameImages.map(image => (
          <Card key={image.id} className="overflow-hidden border-none rounded-md group">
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
              <div className="bg-card p-2 text-center">
                <p className="text-sm font-semibold text-card-foreground truncate">{image.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GamesGrid;
