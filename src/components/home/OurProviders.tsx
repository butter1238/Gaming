import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

const OurProviders = () => {
  const gameImages = PlaceHolderImages.filter(img => 
    img.id.startsWith('provider-')
  );

  const gameOrder = [
    'provider-creed',
    'provider-mac-excite',
    'provider-mac88',
    'provider-mac88-virtual',
    'provider-fun-games',
    'provider-evolution-gaming',
    'provider-ezugi',
    'provider-vivo-gaming',
    'provider-turbo-games',
    'provider-spribe',
    'provider-gamzix',
    'provider-jili',
    'provider-pragmatic-play',
    'provider-red-tiger',
    'provider-netent',
    'provider-play-n-go',
  ];

  const sortedGameImages = gameImages.sort((a, b) => gameOrder.indexOf(a.id) - gameOrder.indexOf(b.id));

  return (
    <div className="mt-4">
      <div className="bg-red-600 text-white font-bold p-2 text-left uppercase tracking-wider">
        Our Provider
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
        {sortedGameImages.map(image => (
          <div key={image.id} className="bg-card border border-gray-700 rounded-md overflow-hidden group">
            <div className="relative aspect-video w-full">
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            </div>
            <div className="p-2 flex flex-col sm:flex-row justify-between items-center sm:items-center gap-2 sm:gap-0">
              <p className="text-sm font-semibold text-card-foreground truncate text-center sm:text-left">{image.title}</p>
              <Button size="sm" className="shine-button text-xs h-6 px-2 bg-gray-600 hover:bg-gray-500 text-white rounded-sm w-full sm:w-auto">
                Play Now <span className="ml-1 hidden sm:inline">►</span>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurProviders;
