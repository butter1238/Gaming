'use client';

import { useEffect, useState } from 'react';
import { useAuth, useFirestore, useCollection, useMemoFirebase, useDoc } from '@/firebase';
import { addDoc, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { collection, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import RightSidebar from '@/components/home/RightSidebar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Trash } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const eventSchema = z.object({
  name: z.string().min(1, 'Event name is required.'),
  status: z.string().min(1, 'Status is required.'),
  time: z.string().optional(),
  live: z.boolean().default(false),
});

type EventForm = z.infer<typeof eventSchema>;

const horseRacingEventSchema = z.object({
  name: z.string().min(1, 'Event name is required.'),
  times: z.string().min(1, 'Times are required.').transform(val => val.split(',').map(t => t.trim())),
});

type HorseRacingEventForm = z.infer<typeof horseRacingEventSchema>;

const greyhoundRacingEventSchema = z.object({
  name: z.string().min(1, 'Event name is required.'),
  times: z.string().min(1, 'Times are required.').transform(val => val.split(',').map(t => t.trim())),
});

type GreyhoundRacingEventForm = z.infer<typeof greyhoundRacingEventSchema>;

const winGoPredictionSchema = z.object({
  prediction: z.coerce.number().min(0).max(9),
});

type WinGoPredictionForm = z.infer<typeof winGoPredictionSchema>;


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
  const collections = {
      'users': useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]),
      'header-links': useMemoFirebase(() => firestore ? collection(firestore, 'menus/header/links') : null, [firestore]),
      'sports-links': useMemoFirebase(() => firestore ? collection(firestore, 'menus/sports/links') : null, [firestore]),
      'cricket-events': useMemoFirebase(() => firestore ? collection(firestore, 'cricket-events') : null, [firestore]),
      'football-events': useMemoFirebase(() => firestore ? collection(firestore, 'football-events') : null, [firestore]),
      'tennis-events': useMemoFirebase(() => firestore ? collection(firestore, 'tennis-events') : null, [firestore]),
      'basketball-events': useMemoFirebase(() => firestore ? collection(firestore, 'basketball-events') : null, [firestore]),
      'baseball-events': useMemoFirebase(() => firestore ? collection(firestore, 'baseball-events') : null, [firestore]),
      'ice-hockey-events': useMemoFirebase(() => firestore ? collection(firestore, 'ice-hockey-events') : null, [firestore]),
      'table-tennis-events': useMemoFirebase(() => firestore ? collection(firestore, 'table-tennis-events') : null, [firestore]),
      'darts-events': useMemoFirebase(() => firestore ? collection(firestore, 'darts-events') : null, [firestore]),
      'volleyball-events': useMemoFirebase(() => firestore ? collection(firestore, 'volleyball-events') : null, [firestore]),
      'mixed-martial-arts-events': useMemoFirebase(() => firestore ? collection(firestore, 'mixed-martial-arts-events') : null, [firestore]),
      'kabaddi-events': useMemoFirebase(() => firestore ? collection(firestore, 'kabaddi-events') : null, [firestore]),
      'rugby-events': useMemoFirebase(() => firestore ? collection(firestore, 'rugby-events') : null, [firestore]),
      'futsal-events': useMemoFirebase(() => firestore ? collection(firestore, 'futsal-events') : null, [firestore]),
      'politics-events': useMemoFirebase(() => firestore ? collection(firestore, 'politics-events') : null, [firestore]),
      'binary-events': useMemoFirebase(() => firestore ? collection(firestore, 'binary-events') : null, [firestore]),
      'horse-racing-events': useMemoFirebase(() => firestore ? collection(firestore, 'horse-racing-events') : null, [firestore]),
      'greyhound-racing-events': useMemoFirebase(() => firestore ? collection(firestore, 'greyhound-racing-events') : null, [firestore]),
      'wingo-games': useMemoFirebase(() => firestore ? collection(firestore, 'wingo-games') : null, [firestore]),
  };

  const queries = {
      'cricket-events': useMemoFirebase(() => collections['cricket-events'] ? query(collections['cricket-events'], orderBy('createdAt', 'desc')) : null, [collections['cricket-events']]),
      'football-events': useMemoFirebase(() => collections['football-events'] ? query(collections['football-events'], orderBy('createdAt', 'desc')) : null, [collections['football-events']]),
      'tennis-events': useMemoFirebase(() => collections['tennis-events'] ? query(collections['tennis-events'], orderBy('createdAt', 'desc')) : null, [collections['tennis-events']]),
      'basketball-events': useMemoFirebase(() => collections['basketball-events'] ? query(collections['basketball-events'], orderBy('createdAt', 'desc')) : null, [collections['basketball-events']]),
      'baseball-events': useMemoFirebase(() => collections['baseball-events'] ? query(collections['baseball-events'], orderBy('createdAt', 'desc')) : null, [collections['baseball-events']]),
      'ice-hockey-events': useMemoFirebase(() => collections['ice-hockey-events'] ? query(collections['ice-hockey-events'], orderBy('createdAt', 'desc')) : null, [collections['ice-hockey-events']]),
      'table-tennis-events': useMemoFirebase(() => collections['table-tennis-events'] ? query(collections['table-tennis-events'], orderBy('createdAt', 'desc')) : null, [collections['table-tennis-events']]),
      'darts-events': useMemoFirebase(() => collections['darts-events'] ? query(collections['darts-events'], orderBy('createdAt', 'desc')) : null, [collections['darts-events']]),
      'volleyball-events': useMemoFirebase(() => collections['volleyball-events'] ? query(collections['volleyball-events'], orderBy('createdAt', 'desc')) : null, [collections['volleyball-events']]),
      'mixed-martial-arts-events': useMemoFirebase(() => collections['mixed-martial-arts-events'] ? query(collections['mixed-martial-arts-events'], orderBy('createdAt', 'desc')) : null, [collections['mixed-martial-arts-events']]),
      'kabaddi-events': useMemoFirebase(() => collections['kabaddi-events'] ? query(collections['kabaddi-events'], orderBy('createdAt', 'desc')) : null, [collections['kabaddi-events']]),
      'rugby-events': useMemoFirebase(() => collections['rugby-events'] ? query(collections['rugby-events'], orderBy('createdAt', 'desc')) : null, [collections['rugby-events']]),
      'futsal-events': useMemoFirebase(() => collections['futsal-events'] ? query(collections['futsal-events'], orderBy('createdAt', 'desc')) : null, [collections['futsal-events']]),
      'politics-events': useMemoFirebase(() => collections['politics-events'] ? query(collections['politics-events'], orderBy('createdAt', 'desc')) : null, [collections['politics-events']]),
      'binary-events': useMemoFirebase(() => collections['binary-events'] ? query(collections['binary-events'], orderBy('createdAt', 'desc')) : null, [collections['binary-events']]),
      'horse-racing-events': useMemoFirebase(() => collections['horse-racing-events'] ? query(collections['horse-racing-events'], orderBy('createdAt', 'desc')) : null, [collections['horse-racing-events']]),
      'greyhound-racing-events': useMemoFirebase(() => collections['greyhound-racing-events'] ? query(collections['greyhound-racing-events'], orderBy('createdAt', 'desc')) : null, [collections['greyhound-racing-events']]),
  };

  const { data: users, isLoading: isLoadingUsers } = useCollection<{ id: string; username: string; email: string; }>(collections.users);
  const { data: headerLinks, isLoading: isLoadingHeader } = useCollection<{ label: string; href: string }>(collections['header-links']);
  const { data: sportsLinks, isLoading: isLoadingSports } = useCollection<{ name: string; href: string }>(collections['sports-links']);

  const eventData = {
    'cricket-events': useCollection(queries['cricket-events']),
    'football-events': useCollection(queries['football-events']),
    'tennis-events': useCollection(queries['tennis-events']),
    'basketball-events': useCollection(queries['basketball-events']),
    'baseball-events': useCollection(queries['baseball-events']),
    'ice-hockey-events': useCollection(queries['ice-hockey-events']),
    'table-tennis-events': useCollection(queries['table-tennis-events']),
    'darts-events': useCollection(queries['darts-events']),
    'volleyball-events': useCollection(queries['volleyball-events']),
    'mixed-martial-arts-events': useCollection(queries['mixed-martial-arts-events']),
    'kabaddi-events': useCollection(queries['kabaddi-events']),
    'rugby-events': useCollection(queries['rugby-events']),
    'futsal-events': useCollection(queries['futsal-events']),
    'politics-events': useCollection(queries['politics-events']),
    'binary-events': useCollection(queries['binary-events']),
    'horse-racing-events': useCollection(queries['horse-racing-events']),
    'greyhound-racing-events': useCollection(queries['greyhound-racing-events']),
  };

  const addTestUser = () => {
    if (!collections.users) return;
    const newUser = {
      username: `testuser${Math.floor(Math.random() * 1000)}`,
      email: `test${Math.floor(Math.random() * 1000)}@example.com`,
      registrationDate: serverTimestamp(),
    };
    addDoc(collections.users, newUser).catch(console.error);
  };
  
  const handleAddEvent = (collectionName: keyof typeof collections, form: UseFormReturn<EventForm>) => (values: EventForm) => {
    const collectionRef = collections[collectionName];
    if (!collectionRef) return;
    
    addDoc(collectionRef, {
      ...values,
      icons: values.live ? ['play'] : [],
      odds: ['-', '-', '-', '-', '-', '-'],
      createdAt: serverTimestamp(),
    }).then(() => {
      form.reset();
    }).catch(console.error);
  };
  
  const handleAddHorseRacingEvent = (form: UseFormReturn<HorseRacingEventForm>) => (values: HorseRacingEventForm) => {
    const collectionRef = collections['horse-racing-events'];
    if (!collectionRef) return;

    addDoc(collectionRef, {
        ...values,
        createdAt: serverTimestamp(),
    }).then(() => {
        form.reset();
    }).catch(console.error);
  };
  
  const handleAddGreyhoundRacingEvent = (form: UseFormReturn<GreyhoundRacingEventForm>) => (values: GreyhoundRacingEventForm) => {
    const collectionRef = collections['greyhound-racing-events'];
    if (!collectionRef) return;

    addDoc(collectionRef, {
        ...values,
        createdAt: serverTimestamp(),
    }).then(() => {
        form.reset();
    }).catch(console.error);
  };

  const handleDeleteEvent = (collectionName: string, eventId: string) => {
    if (!firestore) return;
    const eventDocRef = doc(firestore, collectionName, eventId);
    deleteDoc(eventDocRef).catch(console.error);
  };

  const EventManager = ({ title, collectionName }: { title: string; collectionName: keyof typeof collections }) => {
    const { data: events, isLoading } = eventData[collectionName as keyof typeof eventData] || { data: [], isLoading: true };
    
    const form = useForm<EventForm>({
      resolver: zodResolver(eventSchema),
      defaultValues: {
        name: '',
        status: 'Upcoming',
        time: '',
        live: false,
      },
    });

    return (
      <Card className="col-span-1 md:col-span-3">
        <CardHeader>
          <CardTitle>Manage {title}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold mb-2">Add New {title} Event</h4>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddEvent(collectionName, form))} className="space-y-4">
                <FormField
                  control={form.control}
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
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Status</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Upcoming">Upcoming</SelectItem>
                          <SelectItem value="In-Play">In-Play</SelectItem>
                          <SelectItem value="Finished">Finished</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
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
                  control={form.control}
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
                        <FormLabel>Mark as Live Event</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={!auth?.currentUser}>Add Event</Button>
              </form>
            </Form>
          </div>
          <div>
            <h4 className="font-bold mb-2">Current {title} Events</h4>
            <ScrollArea className="h-96">
              {isLoading && <p>Loading events...</p>}
              {events && events.length > 0 ? (
                <ul className="space-y-2 text-sm">
                  {events.map((event: any) => (
                    <li key={event.id} className="border p-2 rounded-md bg-muted flex justify-between items-center">
                      <div>
                        <p><strong>{event.name}</strong></p>
                        <p>Status: {event.status} {event.live ? `(Live ${event.time})` : ''}</p>
                      </div>
                      <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDeleteEvent(collectionName, event.id)}>
                        <Trash size={16} />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                !isLoading && <p>No {title.toLowerCase()} events found.</p>
              )}
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    );
  };
  
    const HorseRacingEventManager = () => {
    const { data: events, isLoading } = eventData['horse-racing-events'];
    
    const form = useForm<HorseRacingEventForm>({
      resolver: zodResolver(horseRacingEventSchema),
      defaultValues: { name: '', times: '' },
    });

    return (
      <Card className="col-span-1 md:col-span-3">
        <CardHeader>
          <CardTitle>Manage Horse Racing</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold mb-2">Add New Horse Racing Event</h4>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddHorseRacingEvent(form))} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Kembla Grange (AUS) 4th Nov" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="times"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Times (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 11:10, 11:50, 12:25" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={!auth?.currentUser}>Add Event</Button>
              </form>
            </Form>
          </div>
          <div>
            <h4 className="font-bold mb-2">Current Horse Racing Events</h4>
            <ScrollArea className="h-96">
              {isLoading && <p>Loading events...</p>}
              {events && events.length > 0 ? (
                <ul className="space-y-2 text-sm">
                  {events.map((event: any) => (
                    <li key={event.id} className="border p-2 rounded-md bg-muted flex justify-between items-center">
                      <div>
                        <p><strong>{event.name}</strong></p>
                        <p>Times: {event.times.join(', ')}</p>
                      </div>
                      <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDeleteEvent('horse-racing-events', event.id)}>
                        <Trash size={16} />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                !isLoading && <p>No horse racing events found.</p>
              )}
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    );
  };
  
  const GreyhoundRacingEventManager = () => {
    const { data: events, isLoading } = eventData['greyhound-racing-events'];
    
    const form = useForm<GreyhoundRacingEventForm>({
      resolver: zodResolver(greyhoundRacingEventSchema),
      defaultValues: { name: '', times: '' },
    });

    return (
      <Card className="col-span-1 md:col-span-3">
        <CardHeader>
          <CardTitle>Manage Greyhound Racing</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-bold mb-2">Add New Greyhound Racing Event</h4>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleAddGreyhoundRacingEvent(form))} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Event Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Sale (AUS) 4th Nov" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="times"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Times (comma-separated)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 11:08, 11:30, 11:52" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={!auth?.currentUser}>Add Event</Button>
              </form>
            </Form>
          </div>
          <div>
            <h4 className="font-bold mb-2">Current Greyhound Racing Events</h4>
            <ScrollArea className="h-96">
              {isLoading && <p>Loading events...</p>}
              {events && events.length > 0 ? (
                <ul className="space-y-2 text-sm">
                  {events.map((event: any) => (
                    <li key={event.id} className="border p-2 rounded-md bg-muted flex justify-between items-center">
                      <div>
                        <p><strong>{event.name}</strong></p>
                        <p>Times: {event.times.join(', ')}</p>
                      </div>
                      <Button variant="destructive" size="icon" className="h-8 w-8" onClick={() => handleDeleteEvent('greyhound-racing-events', event.id)}>
                        <Trash size={16} />
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                !isLoading && <p>No greyhound racing events found.</p>
              )}
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    );
  };
  
    const WinGoManager = ({ title, gameId }: { title: string; gameId: string }) => {
    const firestore = useFirestore();
    const gameDocRef = useMemoFirebase(() => firestore ? doc(firestore, 'wingo-games', gameId) : null, [firestore, gameId]);
    const { data: gameData, isLoading } = useDoc(gameDocRef);

    const [countdown, setCountdown] = useState(30);

    const form = useForm<WinGoPredictionForm>({
        resolver: zodResolver(winGoPredictionSchema),
        defaultValues: { prediction: undefined },
    });
    
    useEffect(() => {
        if (!firestore) return;
        if (!gameData) {
            const initialResults = Array.from({ length: 10 }, (_, i) => ({
                result: i === 0 || i === 5 ? 'Red + Violet' : i % 2 === 1 ? 'Green' : 'Red',
                color: i === 0 || i === 5 ? 'red-violet' : i % 2 === 1 ? 'green' : 'red',
                number: i,
                bet: 'wait..',
                noOfUser: 'wait..',
                amountToPay: 'wait..'
            }));
            const periodId = new Date().toISOString().replace(/[-:.]/g, '').slice(0, -4) + Math.floor(1000 + Math.random() * 9000);

            setDoc(doc(firestore, 'wingo-games', gameId), {
                periodId: periodId,
                nextPrediction: null,
                totalBetAmount: 0,
                results: initialResults
            });
        }
    }, [firestore, gameData, gameId]);

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(prev => (prev > 0 ? prev - 1 : 30));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const handleSetPrediction = (values: WinGoPredictionForm) => {
        if (!gameDocRef) return;
        setDoc(gameDocRef, { nextPrediction: values.prediction }, { merge: true });
        form.reset();
    };
    
    const handleUnsetPrediction = () => {
        if (!gameDocRef) return;
        setDoc(gameDocRef, { nextPrediction: null }, { merge: true });
    };

    const getResultColorClass = (color: string) => {
        switch (color) {
            case 'green': return 'text-green-500';
            case 'red': return 'text-red-500';
            case 'red-violet': return 'text-red-500';
            default: return 'text-foreground';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>{title}</span>
                    <span className="text-sm font-normal text-muted-foreground">Period Id: {gameData?.periodId || '...'}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <p className="font-bold">Count Down: <span className="text-red-500">{countdown}s</span></p>
                        <p className="mt-2">Next prediction: <span className="font-bold text-red-500">{gameData?.nextPrediction ?? 'NOT SET'}</span></p>
                    </div>
                    <div>
                        <p className="font-bold mb-2">Prediction Form</p>
                         <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSetPrediction)} className="flex items-center gap-2">
                                <FormField
                                    control={form.control}
                                    name="prediction"
                                    render={({ field }) => (
                                        <FormItem className="flex-grow">
                                            <FormControl>
                                                <Input type="number" placeholder="Enter a number from 0-9" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit">Confirm Next Prediction</Button>
                                <Button type="button" variant="secondary" onClick={handleUnsetPrediction}>Unset Prediction</Button>
                            </form>
                        </Form>
                    </div>
                </div>

                <div className="mt-6">
                    <p className="font-bold mb-2">TOTAL BET AMOUNT: {gameData?.totalBetAmount || 0}</p>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Result</TableHead>
                                <TableHead>Number</TableHead>
                                <TableHead>Bet</TableHead>
                                <TableHead>No. of User</TableHead>
                                <TableHead>Amount to Pay</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isLoading ? (
                                <TableRow><TableCell colSpan={5} className="text-center">Loading...</TableCell></TableRow>
                            ) : gameData?.results.map((item: any, index: number) => (
                                <TableRow key={index}>
                                    <TableCell className={getResultColorClass(item.color)}>{item.result}</TableCell>
                                    <TableCell>{item.number}</TableCell>
                                    <TableCell>{item.bet}</TableCell>
                                    <TableCell>{item.noOfUser}</TableCell>
                                    <TableCell>{item.amountToPay}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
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
          </div>

          <div className="space-y-4">
            <WinGoManager title="WinGo 30Sec" gameId="wingo-30s" />
            <EventManager title="Cricket" collectionName="cricket-events" />
            <EventManager title="Football" collectionName="football-events" />
            <EventManager title="Tennis" collectionName="tennis-events" />
            <HorseRacingEventManager />
            <GreyhoundRacingEventManager />
            <EventManager title="Basketball" collectionName="basketball-events" />
            <EventManager title="Baseball" collectionName="baseball-events" />
            <EventManager title="Ice Hockey" collectionName="ice-hockey-events" />
            <EventManager title="Table Tennis" collectionName="table-tennis-events" />
            <EventManager title="Darts" collectionName="darts-events" />
            <EventManager title="Volleyball" collectionName="volleyball-events" />
            <EventManager title="Mixed Martial Arts" collectionName="mixed-martial-arts-events" />
            <EventManager title="Kabaddi" collectionName="kabaddi-events" />
            <EventManager title="Rugby" collectionName="rugby-events" />
            <EventManager title="Futsal" collectionName="futsal-events" />
            <EventManager title="Politics" collectionName="politics-events" />
            <EventManager title="Binary" collectionName="binary-events" />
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
