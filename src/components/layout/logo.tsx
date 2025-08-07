import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import styles from './logo.module.css';

interface LogoProps {
  showTitle?: boolean;
}

export function Logo({ showTitle = false }: LogoProps) {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    // This ensures the animation only runs on the client side
    setIsMounted(true);
  }, []);

  // Solo renderizar el título si showTitle es true
  if (!showTitle) {
    return (
      <Link href="/" className={styles.logoLink}>
        <Image
          src="/logo/logo.svg"
          alt="Logo Serena"
          width={32}
          height={61}
          className={styles.logoImage}
        />
      </Link>
    );
  }

  return (
    <Link href="/" className={styles.logoLink}>
      <Image
        src="/logo/logo.svg"
        alt="Logo Serena"
        width={32}
        height={61}
        className={styles.logoImage}
      />
      <AnimatePresence>
        {isMounted && (
          <motion.span 
            className={styles.logoText}
            initial={{ opacity: 0, x: -10 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              transition: { 
                duration: 0.5,
                ease: [0.2, 0.8, 0.2, 1]
              }
            }}
            exit={{ 
              opacity: 0, 
              x: -10,
              transition: { 
                duration: 0.3,
                ease: [0.2, 0.8, 0.2, 1]
              }
            }}
          >
            Serena
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );
}
