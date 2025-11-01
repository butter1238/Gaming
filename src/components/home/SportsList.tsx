import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const sports = [
  { name: 'Cricket', href: '/cricket' },
  { name: 'Football', href: '/football' },
  { name: 'Tennis', href: '/tennis' },
  { name: 'Horse Racing', href: '/horse-racing' },
  { name: 'Greyhound Racing', href: '/greyhound-racing' },
  { name: 'Binary', href: '/binary' },
  { name: 'Politics', href: '/politics' },
  { name: 'Basketball', href: '/basketball' },
  { name: 'Baseball', href: '/baseball' },
  { name: 'Table Tennis', href: '/table-tennis' },
  { name: 'Volleyball', href: '/volleyball' },
  { name: 'Ice Hockey', href: '/ice-hockey' },
  { name: 'Rugby', href: '/rugby' },
  { name: 'Mixed Martial Arts', href: '/mixed-martial-arts' },
  { name: 'Darts', href: '/darts' },
  { name: 'Futsal', href: '/futsal' },
];

const SportsList = () => {
  return (
    <div className="bg-card my-2 border rounded-md">
      <ul className="divide-y divide-border">
        {sports.map((sport) => (
          <li key={sport.name}>
            <Link
              href={sport.href}
              className="flex items-center justify-between p-3 text-sm font-medium hover:bg-muted/50 transition-colors"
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
