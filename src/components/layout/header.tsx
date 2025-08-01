"use client";

import { useEffect, useState } from 'react';
import { Logo } from './logo';
import { Navigation } from './navigation';
import { MobileNavigation } from './mobile-navigation';
import { CartIcon } from '@/components/cart/cart-icon';
import { SearchBar } from '@/components/search/search-bar';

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
    <header className="sticky top-0 z-40 p-2 md:p-4">
      <div className="container mx-auto">
        <div className="bg-background/90 backdrop-blur-sm rounded-xl border-2 shadow-lg overflow-hidden" style={{ borderColor: '#CEAB44' }}>
          <div className="relative">
            {/* Main Navbar Content - Fixed height container */}
            <div className="flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
              {/* Logo and Mobile Navigation (shared space) */}
              <div className="flex items-center gap-4">
                <Logo showTitle={!isScrolled} />
                
                {/* Mobile Navigation - Inline with logo when scrolled */}
                <div className={`md:hidden transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'}`}>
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
