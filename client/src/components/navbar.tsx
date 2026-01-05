import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [location] = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Available Villas", href: "/villas" },
    { name: "Investment", href: "/investment" },
    { name: "Why Lombok", href: "/why-lombok" },
  ];

  const isDarkBg = location === "/" || location === "/why-lombok" || location === "/investment";

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
      scrolled || mobileMenuOpen ? "bg-background/95 backdrop-blur-md border-border/50 py-2" : "bg-transparent py-4"
    )}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        <Link href="/">
          <a className={cn(
            "text-2xl font-serif font-bold tracking-tighter truncate mr-8 transition-colors",
            (scrolled || mobileMenuOpen || !isDarkBg) ? "text-primary" : "text-white"
          )}>
            LOMBOK ESTATES
          </a>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a className={cn(
                "text-sm font-medium transition-colors hover:opacity-100",
                location === link.href 
                  ? ((scrolled || !isDarkBg) ? "text-primary font-bold" : "text-white font-bold")
                  : ((scrolled || !isDarkBg) ? "text-foreground/80 hover:text-primary" : "text-white/80 hover:text-white")
              )}>
                {link.name}
              </a>
            </Link>
          ))}
          <Button 
            variant="outline" 
            className={cn(
              "transition-colors text-xs px-4 h-9",
              (scrolled || !isDarkBg)
                ? "border-primary text-primary hover:bg-primary hover:text-white" 
                : "border-white text-white hover:bg-white hover:text-primary bg-transparent shadow-[0_0_15px_rgba(0,0,0,0.2)]"
            )}
          >
            Schedule a Private Call
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6 text-primary" />
          ) : (
            <Menu className={cn("w-6 h-6 shadow-sm", (scrolled || !isDarkBg) ? "text-foreground" : "text-white")} />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-border shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a 
                className={cn(
                  "text-lg font-medium py-2 border-b border-border/50",
                  location === link.href ? "text-primary" : "text-foreground"
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            </Link>
          ))}
          <Button className="mt-2 w-full bg-primary text-white">
            Schedule a Private Call
          </Button>
        </div>
      )}
    </nav>
  );
}
