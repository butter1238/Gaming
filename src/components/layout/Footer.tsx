import Link from 'next/link';
import { Home, Zap, Spade, User, Search } from 'lucide-react';

const Footer = () => {
  return (
    <>
      <footer className="bg-card text-card-foreground border-t mt-8 py-4 hidden lg:block">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          <p className="mb-2">This is a clone website for demonstration purposes.</p>
          <p>&copy; {new Date().getFullYear()} Laser247 Clone. All rights reserved.</p>
        </div>
      </footer>
      <div className="lg:hidden h-16" />
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t z-40">
        <div className="flex justify-around items-center h-16">
          <FooterIconLink href="/" icon={<Home />} label="Home" />
          <FooterIconLink href="/in-play" icon={<Zap />} label="In-Play" />
          <FooterIconLink href="/casino" icon={<Spade />} label="Casino" />
          <FooterIconLink href="/search" icon={<Search />} label="Search" />
          <FooterIconLink href="/profile" icon={<User />} label="Profile" />
        </div>
      </div>
    </>
  );
};

const FooterIconLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
  <Link href={href} className="flex flex-col items-center justify-center text-muted-foreground hover:text-primary w-1/5 pt-2 pb-1">
    {icon}
    <span className="text-xs mt-1">{label}</span>
  </Link>
);

export default Footer;
