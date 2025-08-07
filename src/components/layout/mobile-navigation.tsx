'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/products', label: 'Productos' },
];

const mobileItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.3,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
  exit: { opacity: 0, x: 10 },
  tap: { scale: 0.95 },
};

export function MobileNavigation({ isScrolled }: { isScrolled: boolean }) {
  const pathname = usePathname();
  const [activePath, setActivePath] = useState(pathname);
  const router = useRouter();

  // Actualizar la ruta activa cuando cambie la ruta
  useEffect(() => {
    setActivePath(pathname);
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    // Evitar la navegación por defecto para controlar la animación
    e.preventDefault();
    
    // Si ya estamos en la página, no hacer nada
    if (pathname === href) return;
    
    // Navegar después de un pequeño retraso para permitir la animación
    setTimeout(() => {
      router.push(href);
    }, 150);
  };

  return (
    <nav className="w-auto">
      <div className="flex items-center gap-2 text-base font-medium">
        <AnimatePresence mode="wait">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              custom={index}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={mobileItemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap="tap"
              className="relative"
            >
              <Link
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={cn(
                  'relative inline-block py-2 px-4 rounded-md whitespace-nowrap',
                  'transition-colors duration-200',
                  pathname === link.href
                    ? 'text-primary font-semibold bg-accent/20'
                    : 'text-foreground/90 hover:bg-accent/10',
                  'active:scale-95 transition-transform duration-150'
                )}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span 
                    className="absolute left-0 right-0 mx-auto bottom-0 h-0.5 bg-primary"
                    style={{ width: '60%' }}
                    layoutId="mobile-nav-underline"
                    transition={{
                      type: 'spring',
                      stiffness: 500,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </nav>
  );
}
