import LeftSidebar from '@/components/layout/LeftSidebar';
import RightSidebar from '@/components/layout/RightSidebar';
import ImageCarousel from '@/components/home/ImageCarousel';
import GameTabs from '@/components/home/GameTabs';
import PopularEvents from '@/components/home/PopularEvents';
import PromotionalBanners from '@/components/home/PromotionalBanners';
import GamesGrid from '@/components/home/GamesGrid';
import MoreGamesGrid from '@/components/home/MoreGamesGrid';
import NewLaunchGames from '@/components/home/NewLaunchGames';
import FeaturedGames from '@/components/home/FeaturedGames';
import CasinoGames from '@/components/home/CasinoGames';
import Mac88Games from '@/components/home/Mac88Games';

export default function Home() {
  return (
    <div className="container mx-auto px-2 sm:px-4 py-1">
      <PopularEvents />
      <PromotionalBanners />
      <GamesGrid />
      <MoreGamesGrid />
      <NewLaunchGames />
      <FeaturedGames />
      <div className="bg-red-600 text-white font-bold p-2 text-left uppercase tracking-wider mt-4">
        RECENT Games
      </div>
      <CasinoGames />
      <Mac88Games />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 mt-2">
        <aside className="hidden lg:block lg:col-span-2">
          <LeftSidebar />
        </aside>
        <section className="lg:col-span-7 space-y-1">
          <ImageCarousel />
          <GameTabs />
        </section>
        <aside className="lg:col-span-3">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
}
