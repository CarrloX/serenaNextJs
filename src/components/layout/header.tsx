"use client";

import { Logo } from './logo';
import { Navigation } from './navigation';
import { CartIcon } from '@/components/cart/cart-icon';
import { SearchBar } from '@/components/search/search-bar';

export function Header() {
  return (
    <header className="sticky top-0 z-40 p-2 md:p-4">
      <div className="container mx-auto bg-background/90 backdrop-blur-sm rounded-xl border-2 shadow-lg" style={{ borderColor: '#CEAB44' }}>
        <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Logo />
          </div>

          <Navigation />
          
          <div className="flex items-center gap-4">
            {/* <div className="hidden md:block">
               <SearchBar />
            </div> */}
           
            <CartIcon />
          </div>
        </div>
         {/* <div className="md:hidden p-4 border-t">
            <SearchBar />
          </div> */}
      </div>
    </header>
  );
}
