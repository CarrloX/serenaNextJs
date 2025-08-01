'use client';

import { usePathname } from 'next/navigation';
import { CreditosLink } from "@/components/ui/creditos-link";

function CreditosRedirectButton() {
  return <CreditosLink />;
}

export function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();
  
  // Don't render footer on the creditos page
  if (pathname === '/creditos') {
    return null;
  }
  
  return (
    <footer className="bg-card border-t mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center space-y-3">
          <p className="text-muted-foreground/90">
            &copy; {currentYear} Serena. Todos los derechos reservados.
          </p>
          <div className="py-1">
            <CreditosRedirectButton />
          </div>
          <p className="text-muted-foreground/80 text-sm">
            Hecho con <span className="text-primary">♥</span> para tu belleza natural.
          </p>
          
          {/* Social links can be added here in the future */}
          <div className="flex justify-center space-x-4 pt-2">
            <a href="#" className="text-muted-foreground/70 hover:text-primary transition-colors" aria-label="Instagram">
              <span className="sr-only">Instagram</span>
              <span className="text-lg">📱</span>
            </a>
            <a href="#" className="text-muted-foreground/70 hover:text-primary transition-colors" aria-label="Facebook">
              <span className="sr-only">Facebook</span>
              <span className="text-lg">💻</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
