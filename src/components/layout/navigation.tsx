"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Inicio' },
  { href: '/products', label: 'Productos' },
];

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
};

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-6 text-xl font-medium">
      {navLinks.map((link, index) => (
        <motion.div
          key={link.href}
          custom={index}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link
            href={link.href}
            className={cn(
              'relative inline-block',
              'hover:text-primary transition-colors',
              pathname === link.href 
                ? 'text-primary font-bold' 
                : 'text-foreground/90'
            )}
          >
            {link.label}
            {pathname === link.href && (
              <motion.span 
                className="absolute left-0 -bottom-1 w-full h-0.5 bg-primary"
                layoutId="nav-underline"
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
    </nav>
  );
}
