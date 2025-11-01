import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const PopularEvents = () => {
  const popularEventImage = PlaceHolderImages.find(img => img.id === 'popular-events-banner');

  return (
    <div className="relative w-full aspect-[16/3] my-2 rounded-md overflow-hidden">
      {popularEventImage && (
        <Image
            src={popularEventImage.imageUrl}
            alt={popularEventImage.description}
            fill
            className="object-cover"
            data-ai-hint={popularEventImage.imageHint}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-wider popular-events-text text-center">
          <span className="text-orange-400">Popular</span> Events
        </h2>
      </div>
    </div>
  );
};

export default PopularEvents;
