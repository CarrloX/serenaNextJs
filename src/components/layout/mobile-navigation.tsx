'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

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
      duration: 0.4,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
  tap: { scale: 0.95 },
};

export function MobileNavigation({ isScrolled }: { isScrolled: boolean }) {
  const pathname = usePathname();

  return (
    <nav className="w-auto">
      <div className="flex items-center gap-2 text-base font-medium">
        {navLinks.map((link, index) => (
          <motion.div
            key={link.href}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={mobileItemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap="tap"
          >
            <div className="relative">
              <Link
                href={link.href}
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
              </Link>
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
            </div>
          </motion.div>
        ))}
      </div>
    </nav>
  );
}
