import { Cloudy } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 max-w-screen-2xl items-center justify-between mx-auto">
        <a href="#" className="p-4 flex items-center gap-2 font-bold">
          <Cloudy className="h-6 w-6 text-primary" />
          <span className="text-xl">Vitor Sperinde Lima</span>
        </a>
        <nav className="hidden md:flex items-center gap-4 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              {link.name}
            </a>
          ))}
        
          <a href="#contact">
            <Button>Contact Me</Button>
          </a>
        </nav>
      </div>
    </header>
  );
}
