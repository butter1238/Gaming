'use client';

import { useEffect } from 'react';
import { useAuth, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { addDoc, deleteDoc, doc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { collection, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RightSidebar from '@/components/home/RightSidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { useForm, useForm as useFootballForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash } from 'lucide-react';

const cricketEventSchema = z.object({
  name: z.string().min(1, 'Event name is required.'),
  status: z.string().min(1, 'Status is required.'),
  time: z.string().optional(),
  live: z.boolean().default(false),
});

type CricketEventForm = z.infer<typeof cricketEventSchema>;

const footballEventSchema = z.object({
  name: z.string().min(1, 'Event name is required.'),
  status: z.string().min(1, 'Status is required.'),
  time: z.string().optional(),
  live: z.boolean().default(false),
});

type FootballEventForm = z.infer<typeof footballEventSchema>;


const AdminPage = () => {
  const firestore = useFirestore();
  const auth = useAuth();
  
  const cricketForm = useForm<CricketEventForm>({
    resolver: zodResolver(cricketEventSchema),
    defaultValues: {
      name: '',
      status: 'Upcoming',
      time: '',
      live: false,
    },
  });

  const footballForm = useFootballForm<FootballEventForm>({
    resolver: zodResolver(footballEventSchema),
    defaultValues: {
        name: '',
        status: 'Upcoming',
        time: '',
        live: false,
    }
  });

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
  const cricketEventsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'cricket-events') : null, [firestore]);
  const footballEventsCollectionRef = useMemoFirebase(() => firestore ? collection(firestore, 'football-events') : null, [firestore]);
  
  const cricketEventsQuery = useMemoFirebase(() => cricketEventsCollectionRef ? query(cricketEventsCollectionRef, orderBy('createdAt', 'desc')) : null, [cricketEventsCollectionRef]);
  const footballEventsQuery = useMemoFirebase(() => footballEventsCollectionRef ? query(footballEventsCollectionRef, orderBy('createdAt', 'desc')) : null, [footballEventsCollectionRef]);

  // Fetch collections
  const { data: users, isLoading: isLoadingUsers } = useCollection<{ id: string; username: string; email: string; }>(usersCollectionRef);
  const { data: headerLinks, isLoading: isLoadingHeader } = useCollection<{ label: string; href: string }>(headerLinksCollectionRef);
  const { data: sportsLinks, isLoading: isLoadingSports } = useCollection<{ name: string; href: string }>(sportsLinksCollectionRef);
  const { data: cricketEvents, isLoading: isLoadingCricketEvents } = useCollection(cricketEventsQuery);
  const { data: footballEvents, isLoading: isLoadingFootballEvents } = useCollection(footballEventsQuery);

  const addTestUser = () => {
    if (!usersCollectionRef) return;
    const newUser = {
      username: `testuser${Math.floor(Math.random() * 1000)}`,
      email: `test${Math.floor(Math.random() * 1000)}@example.com`,
      registrationDate: serverTimestamp(),
    };
    addDoc(usersCollectionRef, newUser).catch(console.error);
  };
  
  const handleAddCricketEvent = (values: CricketEventForm) => {
    if (!cricketEventsCollectionRef) return;
    
    addDoc(cricketEventsCollectionRef, {
      ...values,
      icons: values.live ? ['play', 'f', 'b'] : [],
      odds: ['-', '-', '-', '-', '-', '-'],
      createdAt: serverTimestamp(),
    }).then(() => {
      cricketForm.reset();
    }).catch(console.error);
  };

  const handleAddFootballEvent = (values: FootballEventForm) => {
    if (!footballEventsCollectionRef) return;
    
    addDoc(footballEventsCollectionRef, {
      ...values,
      icons: values.live ? ['play', 'p'] : ['g'],
      odds: ['-', '-', '-', '-', '-', '-'],
      createdAt: serverTimestamp(),
    }).then(() => {
      footballForm.reset();
    }).catch(console.error);
  };
  
  const handleDeleteCricketEvent = (eventId: string) => {
    if (!firestore) return;
    const eventDocRef = doc(firestore, 'cricket-events', eventId);
    deleteDoc(eventDocRef).catch(console.error);
  };
  
  const handleDeleteFootballEvent = (eventId: string) => {
    if (!firestore) return;
    const eventDocRef = doc(firestore, 'football-events', eventId);
    deleteDoc(eventDocRef).catch(console.error);
  };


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

            <Card className="col-span-1 md:col-span-3">
                <CardHeader>
                    <CardTitle>Manage Cricket Events</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-bold mb-2">Add New Cricket Event</h4>
                         <Form {...cricketForm}>
                            <form onSubmit={cricketForm.handleSubmit(handleAddCricketEvent)} className="space-y-4">
                                <FormField
                                control={cricketForm.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Event Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Team A vs Team B" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={cricketForm.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Status</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., In-Play or 11:00" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={cricketForm.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Time (if In-Play)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 12:30" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                 <FormField
                                    control={cricketForm.control}
                                    name="live"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                        <FormControl>
                                            <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>
                                            Mark as Live Event
                                            </FormLabel>
                                        </div>
                                        </FormItem>
                                    )}
                                    />
                                <Button type="submit" disabled={!auth?.currentUser}>Add Event</Button>
                            </form>
                        </Form>
                    </div>
                     <div>
                        <h4 className="font-bold mb-2">Current Cricket Events</h4>
                         <ScrollArea className="h-96">
                            {isLoadingCricketEvents && <p>Loading events...</p>}
                            {cricketEvents && cricketEvents.length > 0 ? (
                                <ul className="space-y-2 text-sm">
                                    {cricketEvents.map((event) => (
                                    <li key={event.id} className="border p-2 rounded-md bg-muted flex justify-between items-center">
                                        <div>
                                            <p><strong>{event.name}</strong></p>
                                            <p>Status: {event.status} {event.live ? `(Live ${event.time})` : ''}</p>
                                        </div>
                                        <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDeleteCricketEvent(event.id)}>
                                            <Trash size={16} />
                                        </Button>
                                    </li>
                                    ))}
                                </ul>
                            ) : (
                                !isLoadingCricketEvents && <p>No cricket events found.</p>
                            )}
                         </ScrollArea>
                    </div>
                </CardContent>
            </Card>

            <Card className="col-span-1 md:col-span-3">
                <CardHeader>
                    <CardTitle>Manage Football Events</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-bold mb-2">Add New Football Event</h4>
                         <Form {...footballForm}>
                            <form onSubmit={footballForm.handleSubmit(handleAddFootballEvent)} className="space-y-4">
                                <FormField
                                control={footballForm.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Event Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Team A vs Team B" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={footballForm.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Status</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., In-Play or 16:30" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={footballForm.control}
                                name="time"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Time (if In-Play)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., 12:30" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                 <FormField
                                    control={footballForm.control}
                                    name="live"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                        <FormControl>
                                            <Checkbox
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                            />
                                        </FormControl>
                                        <div className="space-y-1 leading-none">
                                            <FormLabel>
                                            Mark as Live Event
                                            </FormLabel>
                                        </div>
                                        </FormItem>
                                    )}
                                    />
                                <Button type="submit" disabled={!auth?.currentUser}>Add Football Event</Button>
                            </form>
                        </Form>
                    </div>
                     <div>
                        <h4 className="font-bold mb-2">Current Football Events</h4>
                         <ScrollArea className="h-96">
                            {isLoadingFootballEvents && <p>Loading events...</p>}
                            {footballEvents && footballEvents.length > 0 ? (
                                <ul className="space-y-2 text-sm">
                                    {footballEvents.map((event) => (
                                    <li key={event.id} className="border p-2 rounded-md bg-muted flex justify-between items-center">
                                        <div>
                                            <p><strong>{event.name}</strong></p>
                                            <p>Status: {event.status} {event.live ? `(Live ${event.time})` : ''}</p>
                                        </div>
                                        <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDeleteFootballEvent(event.id)}>
                                            <Trash size={16} />
                                        </Button>
                                    </li>
                                    ))}
                                </ul>
                            ) : (
                                !isLoadingFootballEvents && <p>No football events found.</p>
                            )}
                         </ScrollArea>
                    </div>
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
