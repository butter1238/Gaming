import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

const OurProvider = () => {
  const providerImages = PlaceHolderImages.filter(img => 
    img.id.startsWith('provider-')
  );

  const providerOrder = [
    'provider-creed',
    'provider-mac-excite',
    'provider-mac88',
    'provider-mac88-virtual',
    'provider-fun-games',
    'provider-evolution-gaming',
    'provider-ezugi',
    'provider-vivo-gaming'
  ];

  const sortedProviderImages = providerImages.sort((a, b) => providerOrder.indexOf(a.id) - providerOrder.indexOf(b.id));

  return (
    <div className="mt-4">
      <div className="bg-red-600 text-white font-bold p-2 text-left uppercase tracking-wider">
        Our Provider
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
        {sortedProviderImages.map(image => (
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
              <div className="bg-black/70 p-2 flex justify-between items-center">
                <p className="text-xs font-semibold text-white truncate">{image.title}</p>
                <button className="bg-white text-black text-xs font-bold py-1 px-2 rounded-sm flex items-center gap-1 shine-button">
                  Play Now <span className="text-red-500">►</span>
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default OurProvider;
