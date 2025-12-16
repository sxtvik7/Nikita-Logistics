import { Link, useLocation } from "wouter";
import { useState } from "react";
import { Menu, X, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="w-full sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-xs md:text-sm hidden md:block">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-secondary" />
              +91 836 906 5045 / +91 983 368 1114
            </span>
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-secondary" />
              nikitalogistics2022@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-secondary" />
            Mon - Sat: 9:00 AM - 6:00 PM
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary p-2 rounded text-white group-hover:bg-primary/90 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M2 17 12 22 22 17" />
                  <path d="M2 12 12 17 22 12" />
                  <path d="M2 7 12 2 22 7" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl text-primary tracking-tight leading-none">NIKITA</span>
                <span className="font-sans text-xs font-medium text-secondary tracking-widest uppercase">Logistics</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link 
                  key={link.path} 
                  href={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-secondary relative py-1 cursor-pointer",
                    location === link.path 
                      ? "text-primary font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-secondary" 
                      : "text-slate-600"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Button asChild className="bg-secondary hover:bg-secondary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                <Link href="/contact">
                  Get a Quote
                </Link>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2 text-primary"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-border animate-in slide-in-from-top-5">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                href={link.path}
                className={cn(
                  "block py-2 text-base font-medium border-b border-slate-100 cursor-pointer",
                  location === link.path ? "text-secondary" : "text-slate-600"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="py-2 flex flex-col gap-2 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-secondary" />
                +91 836 906 5045
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary" />
                nikitalogistics2022@gmail.com
              </div>
            </div>
            <Button asChild className="w-full bg-secondary hover:bg-secondary/90 text-white" onClick={() => setIsOpen(false)}>
              <Link href="/contact">
                Get a Quote
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}