'use client';

import { useEffect } from 'react';
import { useAuth, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { addDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { collection, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RightSidebar from '@/components/home/RightSidebar';
import { ScrollArea } from '@/components/ui/scroll-area';

const AdminPage = () => {
  const firestore = useFirestore();
  const auth = useAuth();

  useEffect(() => {
    if (auth && !auth.currentUser) {
      signInAnonymously(auth).catch((error) => {
        console.error("Anonymous sign-in failed:", error);
      });
    }
  }, [auth]);

  // Memoized references
  const usersCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
  const headerLinksCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'menus/header/links') : null, [firestore]);
  const sportsLinksCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'menus/sports/links') : null, [firestore]);

  // Fetch collections
  const { data: users, isLoading: isLoadingUsers } = useCollection<{ id: string; username: string; email: string; }>(usersCollectionRef);
  const { data: headerLinks, isLoading: isLoadingHeader } = useCollection<{ label: string; href: string }>(headerLinksCollectionRef);
  const { data: sportsLinks, isLoading: isLoadingSports } = useCollection<{ name: string; href: string }>(sportsLinksCollectionRef);


  const addTestUser = () => {
    if (!usersCollectionRef) return;
    const newUser = {
      id: `user_${Date.now()}`,
      username: `testuser${Math.floor(Math.random() * 1000)}`,
      email: `test${Math.floor(Math.random() * 1000)}@example.com`,
      registrationDate: serverTimestamp(),
    };
    addDoc(usersCollectionRef, newUser).catch(console.error);
  };

  const sections = [
    'cricket', 'football', 'tennis', 'casino', 'in-play', 'sports-book',
    'baseball', 'basketball', 'binary', 'darts', 'futsal', 
    'greyhound-racing', 'horse-racing', 'ice-hockey', 'kabaddi', 
    'mixed-martial-arts', 'politics', 'rugby', 'table-tennis', 'volleyball'
  ];

  return (
    <div className="container mx-auto px-0 sm:px-4 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        <main className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Admin Panel</CardTitle>
            </CardHeader>
          </Card>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Users</CardTitle>
                <Button onClick={addTestUser} disabled={!auth?.currentUser} size="sm">Add Test User</Button>
              </CardHeader>
              <CardContent>
                {isLoadingUsers && <p>Loading users...</p>}
                <ScrollArea className="h-72">
                  {users && users.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                      {users.map((user) => (
                        <li key={user.id} className="border p-2 rounded-md bg-muted">
                          <p><strong>Username:</strong> {user.username}</p>
                          <p><strong>Email:</strong> {user.email}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    !isLoadingUsers && <p>No users found.</p>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

             <Card>
              <CardHeader>
                <CardTitle>Header Menu Links</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoadingHeader && <p>Loading header links...</p>}
                 <ScrollArea className="h-72">
                    {headerLinks && headerLinks.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                        {headerLinks.map((link) => (
                        <li key={link.id} className="border p-2 rounded-md bg-muted">
                            <p><strong>Label:</strong> {link.label}</p>
                            <p><strong>URL:</strong> {link.href}</p>
                        </li>
                        ))}
                    </ul>
                    ) : (
                    !isLoadingHeader && <p>No header links found.</p>
                    )}
                </ScrollArea>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sports List Links</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoadingSports && <p>Loading sports links...</p>}
                 <ScrollArea className="h-72">
                    {sportsLinks && sportsLinks.length > 0 ? (
                    <ul className="space-y-2 text-sm">
                        {sportsLinks.map((link) => (
                        <li key={link.id} className="border p-2 rounded-md bg-muted">
                            <p><strong>Name:</strong> {link.name}</p>
                            <p><strong>URL:</strong> {link.href}</p>
                        </li>
                        ))}
                    </ul>
                    ) : (
                    !isLoadingSports && <p>No sports links found.</p>
                    )}
                 </ScrollArea>
              </CardContent>
            </Card>

            <Card className="col-span-1 md:col-span-2 lg:col-span-3">
                <CardHeader>
                    <CardTitle>Website Sections</CardTitle>
                </CardHeader>
                <CardContent>
                     <ScrollArea className="h-72">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {sections.map(section => (
                                <div key={section} className="p-4 border rounded-md bg-muted text-center">
                                    <p className="font-bold capitalize">{section.replace(/-/g, ' ')}</p>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
          </div>

        </main>
        <aside className="hidden lg:block">
          <RightSidebar />
        </aside>
      </div>
    </div>
  );
};

export default AdminPage;
