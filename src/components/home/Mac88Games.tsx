import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const Mac88Games = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    [
      'mac88-32-cards',
      'mac88-amar-akbar-anthony',
      'mac88-3-cards-judgement',
      'mac88-queen-race',
      'mac88-lottery',
      'mac88-super-over',
      'mac88-high-low',
      'mac88-dream-wheel',
    ].includes(img.id)
  );

  const gameOrder = [
    'mac88-32-cards',
    'mac88-amar-akbar-anthony',
    'mac88-3-cards-judgement',
    'mac88-queen-race',
    'mac88-lottery',
    'mac88-super-over',
    'mac88-high-low',
    'mac88-dream-wheel',
  ];

  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));

  return (
    <div className="mt-4">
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
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Mac88Games;
