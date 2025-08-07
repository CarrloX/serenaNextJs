"use client";

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from './logo';
import { Navigation } from './navigation';
import { MobileNavigation } from './mobile-navigation';
import { CartIcon } from '@/components/cart/cart-icon';
import { SearchBar } from '@/components/search/search-bar';
import styles from './header.module.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (isHomePage) {
        // Solo en la página de inicio, controlar el scroll
        setIsScrolled(window.scrollY > 0);
      }
    };

    // Llamar una vez al inicio para establecer el estado correcto
    handleScroll();

    // Agregar listener de scroll solo en la página de inicio
    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
    }

    // Limpiar
    return () => {
      if (isHomePage) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isHomePage, pathname]);

  // Mostrar navegación móvil cuando:
  // 1. No estamos en la página de inicio O
  // 2. Estamos en la página de inicio pero hemos hecho scroll
  const showMobileNav = !isHomePage || isScrolled;
  
  // Mostrar el título Serena solo en la página de inicio y sin scroll
  const showSerenaTitle = isHomePage && !isScrolled;

  return (
    <header className={styles.headerContainer}>
      <div className="container mx-auto">
        <div className={styles.navbarContainer}>
          <div className="relative">
            <div className={styles.navbarContent}>
              <div className="flex items-center gap-4 relative">
                <Logo showTitle={showSerenaTitle} />
                
                {/* Navegación móvil - Mostrar cuando corresponda */}
                <div 
                  className={`md:hidden ${styles.mobileNavContainer} ${showMobileNav ? styles.visible : ''}`}
                  style={showMobileNav ? { position: 'relative', opacity: 1 } : undefined}
                >
                  <MobileNavigation isScrolled={showMobileNav} />
                </div>
              </div>

              {/* Navegación de escritorio */}
              <div className="hidden md:block">
                <Navigation />
              </div>
              
              {/* Icono del carrito */}
              <div className="flex items-center gap-4">
                <CartIcon />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
