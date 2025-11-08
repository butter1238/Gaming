import RightSidebar from '@/components/home/RightSidebar';
import SportsList from '@/components/home/SportsList';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminPage = () => {
  return (
    <div className="container mx-auto px-0 sm:px-4 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_300px] gap-4">
        <aside className="hidden lg:block">
          <SportsList />
        </aside>
        <main>
          <Card>
            <CardHeader>
              <CardTitle>Admin Panel</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Welcome to the admin panel.</p>
            </CardContent>
          </Card>
        </main>
        <aside className="hidden lg:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default AdminPage;
