import { Link } from "wouter";
import { Globe, Moon, Sun, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/ui/search-bar";
import { useIsMobile } from "@/hooks/use-mobile";

export function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          {isMobile && (
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          )}
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
              <Globe className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:inline-block text-foreground">Atlas</span>
          </Link>
          
          <div className="hidden md:flex flex-1 max-w-md ml-4">
            <SearchBar placeholder="Search hospitals, guides, or reports..." />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* TODO: Implement language selection */}
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Globe className="h-5 w-5" />
            <span className="sr-only">Select language</span>
          </Button>
          
          {/* TODO: Implement theme toggling */}
          <Button variant="ghost" size="icon">
            <Moon className="h-5 w-5 hidden dark:block" />
            <Sun className="h-5 w-5 block dark:hidden" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* TODO: Implement authentication */}
          <Button className="hidden sm:flex gap-2">
            <User className="h-4 w-4" />
            <span>Sign In</span>
          </Button>
          
          <Button size="icon" className="sm:hidden">
            <User className="h-4 w-4" />
            <span className="sr-only">Sign In</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
