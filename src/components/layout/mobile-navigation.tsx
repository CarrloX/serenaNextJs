'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/products', label: 'Productos' },
];

export function MobileNavigation({ isScrolled }: { isScrolled: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="w-auto">
      <div className="flex items-center gap-4 text-base font-medium">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'py-1 px-3 rounded-md hover:bg-accent hover:text-accent-foreground transition-all duration-300 whitespace-nowrap',
              pathname === link.href && 'text-primary font-bold bg-accent/30',
              'transform hover:scale-105 transition-transform duration-200'
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
