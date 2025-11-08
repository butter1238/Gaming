'use client';

import { useEffect } from 'react';
import { useAuth, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { signInAnonymously } from 'firebase/auth';
import { collection, serverTimestamp } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RightSidebar from '@/components/home/RightSidebar';

const AdminPage = () => {
  const firestore = useFirestore();
  const auth = useAuth();

  useEffect(() => {
    // Sign in anonymously to get permissions
    if (auth) {
      signInAnonymously(auth).catch((error) => {
        console.error("Anonymous sign-in failed:", error);
      });
    }
  }, [auth]);

  // Memoized reference to the 'users' collection
  const usersCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'users');
  }, [firestore]);

  // Fetch users from the collection
  const { data: users, isLoading } = useCollection<{ id: string; username: string; email: string; registrationDate: any }>(usersCollectionRef);

  // Function to add a new test user
  const addTestUser = () => {
    if (!usersCollectionRef || !auth.currentUser) {
      console.error("Firestore, auth, or collection reference is not initialized");
      return;
    }
    const newUser = {
      // The user ID should ideally match the auth UID, but for this test, we'll use a random one.
      id: `user_${Date.now()}`,
      username: `testuser${Math.floor(Math.random() * 1000)}`,
      email: `test${Math.floor(Math.random() * 1000)}@example.com`,
      registrationDate: serverTimestamp(),
    };
    addDocumentNonBlocking(usersCollectionRef, newUser);
  };

  return (
    <div className="container mx-auto px-0 sm:px-4 py-4">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
        <main>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Admin Panel</CardTitle>
              <Button onClick={addTestUser} disabled={!auth.currentUser}>Add Test User</Button>
            </CardHeader>
            <CardContent>
              <h4 className="text-lg font-semibold mb-4">Users from Database</h4>
              {isLoading && <p>Loading users...</p>}
              {!isLoading && !users && <p>Connecting to the database...</p>}
              {users && users.length > 0 ? (
                <ul className="space-y-2">
                  {users.map((user) => (
                    <li key={user.id} className="border p-2 rounded-md bg-muted">
                      <p><strong>ID:</strong> {user.id}</p>
                      <p><strong>Username:</strong> {user.username}</p>
                      <p><strong>Email:</strong> {user.email}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                !isLoading && users && <p>No users in the database yet. Click the button to add one.</p>
              )}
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
