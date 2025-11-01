import SportsList from '@/components/home/SportsList';
import MainContent from '@/components/home/MainContent';
import RightSidebar from '@/components/home/RightSidebar';

export default function SportsListPage() {
  return (
    <div className="container mx-auto px-0 sm:px-4 py-1">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_300px] gap-4">
        <aside className="hidden lg:block">
          <SportsList />
        </aside>
        <main>
          <MainContent />
        </main>
        <aside className="hidden lg:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
}
