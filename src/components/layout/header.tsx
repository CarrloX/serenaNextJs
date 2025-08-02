"use client";

import { useEffect, useState } from 'react';
import { Logo } from './logo';
import { Navigation } from './navigation';
import { MobileNavigation } from './mobile-navigation';
import { CartIcon } from '@/components/cart/cart-icon';
import { SearchBar } from '@/components/search/search-bar';
import styles from './header.module.css';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show mobile navigation when scrolled more than 100px
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    // Add scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Clean up
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={styles.headerContainer}>
      <div className="container mx-auto">
        <div className={styles.navbarContainer}>
          <div className="relative">
            {/* Main Navbar Content - Fixed height container */}
            <div className={styles.navbarContent}>
              {/* Logo and Mobile Navigation (shared space) */}
              <div className="flex items-center gap-4 relative">
                <Logo showTitle={!isScrolled} />
                
                {/* Mobile Navigation - Inline with logo when scrolled */}
                <div 
                  className={`md:hidden ${styles.mobileNavContainer} ${isScrolled ? styles.visible : ''}`}
                >
                  <MobileNavigation isScrolled={isScrolled} />
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden md:block">
                <Navigation />
              </div>
              
              {/* Cart Icon */}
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
