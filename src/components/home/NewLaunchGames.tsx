import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const NewLaunchGames = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    img.id.startsWith('new-launch-')
  );

  const gameOrder = [
    'new-launch-naughty-button',
    'new-launch-race-track',
    'new-launch-jhandi-munda',
    'new-launch-poison-teenpatti',
    'new-launch-pick-3',
    'new-launch-rock-paper-scissors',
    'new-launch-marble-race',
    'new-launch-unique-teenpatti',
  ];

  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));

  return (
    <div className="mt-4">
      <div className="bg-red-600 text-white font-bold p-2 text-center uppercase tracking-wider">
        New Launch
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

export default NewLaunchGames;
