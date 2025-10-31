import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, LogIn, UserPlus, Menu, Home, Zap, BarChart, Trophy, CircleDot, Shield, Spade } from "lucide-react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import LeftSidebar from "./LeftSidebar";

const Header = () => {
  return (
    <header className="bg-card text-card-foreground shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-2 gap-2">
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
            <Link href="/" className="text-2xl font-bold text-primary">
              Laser247
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xs lg:max-w-sm">
            <Input type="search" placeholder="Search..." className="bg-background" />
            <Button size="icon" variant="ghost">
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden sm:inline-flex">
              <LogIn className="mr-2 h-4 w-4" /> Login
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              <UserPlus className="mr-2 h-4 w-4" /> Sign Up
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-primary text-primary-foreground text-sm py-1 overflow-hidden relative h-7 flex items-center">
          <div className="animate-marquee whitespace-nowrap">
            <p>
              Welcome to Laser247! Your one-stop destination for sports betting and live casino games. Please play responsibly.
              <span className="mx-8">|</span>
              New user? Sign up now and get a welcome bonus!
              <span className="mx-8">|</span>
              Check out the latest cricket odds for the upcoming series.
            </p>
          </div>
      </div>
      <nav className="hidden lg:flex items-center justify-center space-x-4 lg:space-x-8 py-2 border-t bg-card">
        <NavLink href="/" icon={<Home />}>Home</NavLink>
        <NavLink href="/in-play" icon={<Zap />}>In-play</NavLink>
        <NavLink href="/multi-market" icon={<BarChart />}>Multi Market</NavLink>
        <NavLink href="/cricket" icon={<Trophy />}>Cricket</NavLink>
        <NavLink href="/soccer" icon={<CircleDot />}>Soccer</NavLink>
        <NavLink href="/tennis" icon={<Shield />}>Tennis</NavLink>
        <NavLink href="/casino" icon={<Spade />}>Live Casino</NavLink>
      </nav>
    </header>
  );
};

const NavLink = ({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) => (
  <Link href={href} className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
    {icon}
    <span>{children}</span>
  </Link>
)

export default Header;
