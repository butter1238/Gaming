import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

const sports = [
  { name: 'Cricket', href: '#' },
  { name: 'Football', href: '#' },
  { name: 'Tennis', href: '#' },
  { name: 'Horse Racing', href: '#' },
  { name: 'Greyhound Racing', href: '#' },
  { name: 'Binary', href: '#' },
  { name: 'Politics', href: '#' },
  { name: 'Basketball', href: '#' },
  { name: 'Baseball', href: '#' },
  { name: 'Table Tennis', href: '#' },
  { name: 'Volleyball', href: '#' },
  { name: 'Ice Hockey', href: '#' },
  { name: 'Darts', href: '#' },
  { name: 'Rugby', href: '#' },
  { name: 'Mixed Martial Arts', href: '#' },
  { name: 'Futsal', href: '#' },
];

const SportsList = () => {
  return (
    <div className="bg-card my-2 border rounded-md">
      <ul className="divide-y divide-border">
        {sports.map((sport, index) => (
          <li key={sport.name}>
            <Link
              href={sport.href}
              className={`flex items-center justify-between p-3 text-sm font-medium hover:bg-muted/50 transition-colors ${sport.name === 'Horse Racing' ? 'bg-slate-200 text-black' : ''}`}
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
