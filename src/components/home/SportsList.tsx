'use client';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useEffect } from 'react';
import { setupSportsLinks } from '@/lib/setup-links';

const SportsList = () => {
  const firestore = useFirestore();

  useEffect(() => {
    if (firestore) {
      setupSportsLinks(firestore);
    }
  }, [firestore]);
  
  const sportsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'menus/sports/links');
  }, [firestore]);

  const { data: sports, isLoading } = useCollection<{ name: string; href: string }>(sportsCollectionRef);

  return (
    <div className="bg-card my-2 border rounded-md">
      <ul className="divide-y divide-border">
        {isLoading && Array.from({ length: 10 }).map((_, index) => (
          <li key={index} className="p-3">
             <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
          </li>
        ))}
        {sports?.map((sport) => (
          <li key={sport.name}>
            <Link
              href={sport.href}
              className={`flex items-center justify-between p-3 text-sm font-medium hover:bg-muted/50 transition-colors`}
            >
              <span>{sport.name}</span>
              <div className="h-5 w-5 text-muted-foreground border-2 border-current rounded-sm flex items-center justify-center">
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SportsList;