import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const PromotionalBanners = () => {
  const sportsImage = PlaceHolderImages.find(img => img.id === 'promo-sports');
  const sportsBookImage = PlaceHolderImages.find(img => img.id === 'promo-sports-book');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
      {sportsImage && (
        <div className="relative w-full aspect-[2/1] rounded-md overflow-hidden group">
          <Image
            src={sportsImage.imageUrl}
            alt={sportsImage.description}
            fill
            className="object-cover"
            data-ai-hint={sportsImage.imageHint}
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute bottom-2 left-4 text-white">
            <h3 className="text-xl font-bold">Sports</h3>
          </div>
        </div>
      )}
      {sportsBookImage && (
        <div className="relative w-full aspect-[2/1] rounded-md overflow-hidden group">
          <Image
            src={sportsBookImage.imageUrl}
            alt={sportsBookImage.description}
            fill
            className="object-cover"
            data-ai-hint={sportsBookImage.imageHint}
          />
          <div className="absolute inset-0 bg-black/30"></div>
          <div className="absolute bottom-2 left-4 text-white">
            <h3 className="text-xl font-bold">Sports Book</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionalBanners;
