import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogIn, User, ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import LeftSidebar from "./LeftSidebar";
import { Menu } from "lucide-react";
import NewsTicker from "./NewsTicker";

const Header = () => {
  return (
    <header className="bg-primary text-primary-foreground shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2 gap-4">
          <div className="flex items-center gap-2">
            <div className="lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-72 bg-card">
                  <LeftSidebar />
                </SheetContent>
              </Sheet>
            </div>
            <Link href="/" className="flex items-center gap-1 text-white">
              <div className="bg-red-600 p-2 py-1 flex items-center skew-x-[-15deg]">
                <span className="font-bold text-xl skew-x-[15deg] italic">MY</span>
              </div>
              <span className="laser-text">LASER</span>
              <div className="bg-red-600 p-2 py-1 flex items-center skew-x-[-15deg]">
                <span className="font-bold text-xl skew-x-[15deg] italic">247</span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Username"
                className="bg-white text-black pl-10 h-8 text-sm"
              />
            </div>
            <Input
              type="password"
              placeholder="Password"
              className="bg-white text-black h-8 text-sm"
            />
            <Button variant="destructive" size="sm" className="h-8">
              Login <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button variant="destructive" size="sm" className="h-8">
              Login With Demo ID <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      <nav className="bg-gradient-to-r from-cyan-600 to-sky-400 text-sm py-1 border-t border-b border-gray-600">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-start space-x-4 overflow-x-auto whitespace-nowrap hide-scrollbar">
                <NavLink href="/sports-list">Home</NavLink>
                <NavLink href="/in-play">In-Play</NavLink>
                <NavLink href="/cricket">Cricket</NavLink>
                <NavLink href="/football">Football</NavLink>
                <NavLink href="/tennis">Tennis</NavLink>
                <NavLink href="/casino" className="bg-orange-500 text-white">Casino</NavLink>
                <NavLink href="/sports-book" className="bg-red-600 text-white relative">
                Sports Book
                <span className="absolute -top-2 -right-3 text-white text-[8px] bg-red-500 rounded-sm px-1">NEW</span>
                </NavLink>
                <NavLink href="/horse-racing">Horse Racing</NavLink>
                <NavLink href="/greyhound-racing">Greyhound Racing</NavLink>
                <NavLink href="/binary" className="relative">
                Binary
                <span className="absolute -top-2 -right-3 text-white text-[8px] bg-red-500 rounded-sm px-1">NEW</span>
                </NavLink>
                <NavLink href="/kabaddi">Kabaddi</NavLink>
                <NavLink href="/politics">Politics</NavLink>
                <NavLink href="/basketball">Basketball</NavLink>
                <NavLink href="/baseball">Baseball</NavLink>
                <NavLink href="/table-tennis">Table Tennis</NavLink>
                <NavLink href="/volleyball">Volleyball</NavLink>
                <NavLink href="/ice-hockey">Ice Hockey</NavLink>
            </div>
        </div>
      </nav>
      <NewsTicker />
    </header>
  );
};

const NavLink = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <Link
    href={href}
    className={`flex items-center gap-2 text-xs font-bold text-primary-foreground hover:bg-black/10 transition-colors px-2 py-1 rounded-sm ${className}`}
  >
    <span>{children}</span>
  </Link>
);

export default Header;
