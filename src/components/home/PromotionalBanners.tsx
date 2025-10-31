import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';

const SportsList = () => {
  const sports = [
    { name: "Cricket", count: 17, live: true },
    { name: "Football", count: 26 },
    { name: "Tennis", count: 23 },
    { name: "Casino", count: 0 },
    { name: "Sports Book", count: 0 },
    { name: "Horse Racing", count: 0 },
    { name: "Greyhound Racing", count: 0 },
    { name: "Binary", count: 1 },
    { name: "Kabaddi", count: 2 },
    { name: "Politics", count: 1 },
    { name: "Basketball", count: 1 },
    { name: "Baseball", count: 0 },
    { name: "Ice Hockey", count: 3 },
    { name: "Volleyball", count: 4 },
  ];

  return (
    <div className="absolute top-0 right-0 h-full w-48 bg-black/50 backdrop-blur-sm p-1 hidden md:block">
        <div className="bg-red-600 text-white text-center text-xs font-bold py-0.5 mb-1">
            <span className="animate-pulse mr-1">(•)</span> LIVE
        </div>
        <ScrollArea className="h-[calc(100%-20px)] w-full">
            <ul className="text-white text-sm font-semibold pr-2">
                {sports.map(sport => (
                    <li key={sport.name} className="flex justify-between items-center py-1.5 px-2 hover:bg-white/10 rounded-sm cursor-pointer text-xs">
                        <span>{sport.name}</span>
                        <Badge variant="secondary" className="h-4 px-1 text-xs bg-gray-500 text-white border-gray-400">{sport.count}</Badge>
                    </li>
                ))}
            </ul>
          <ScrollBar />
        </ScrollArea>
    </div>
  );
}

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
           <div className="absolute inset-0 flex items-start justify-start p-4 bg-gradient-to-b from-black/50 to-transparent">
            <h3 className="text-4xl font-extrabold text-white" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.9)', fontFamily: 'Arial Black, sans-serif', color: '#ffb700' }}>SPORTS</h3>
          </div>
          <SportsList />
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2">
            <h3 className="text-sm font-semibold text-white">Sports</h3>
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
          <div className="absolute inset-0 flex items-center justify-center">
             <h3 className="text-4xl font-extrabold text-white text-center" style={{ textShadow: '2px 2px 6px rgba(0,0,0,0.8)', fontFamily: 'Arial Black, sans-serif' }}>
              <span style={{color: '#ffb700'}}>SPORTS</span> <span style={{color: '#ffb700'}}>BOOK</span>
              <br />
              <span className="text-lg font-bold tracking-widest">LEVEL UP YOUR WINNING</span>
            </h3>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-2">
            <h3 className="text-sm font-semibold text-white">Sports Book</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionalBanners;
