import GamesGrid from '@/components/home/GamesGrid';
import MoreGamesGrid from '@/components/home/MoreGamesGrid';
import PromotionalBanners from '@/components/home/PromotionalBanners';
import PopularEvents from '@/components/home/PopularEvents';
import NewLaunchGames from '@/components/home/NewLaunchGames';
import OurProvider from '@/components/home/OurProvider';
import RecentGames from '@/components/home/RecentGames';

export default function Home() {
  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <PromotionalBanners />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        <GamesGrid />
        <MoreGamesGrid />
      </div>
      <PopularEvents />
      <NewLaunchGames />
      <RecentGames />
      <OurProvider />
    </div>
  );
}
