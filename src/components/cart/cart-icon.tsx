"use client";

import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { Cart } from '@/components/cart/cart';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './cart-icon.module.css';

export function CartIcon() {
  const { cartCount } = useCart();
  const [shake, setShake] = useState(false);
  const prevCount = useRef(cartCount);

  useEffect(() => {
    if (cartCount > prevCount.current) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
    prevCount.current = cartCount;
  }, [cartCount]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="relative h-16 w-16 p-0 flex items-center justify-center">
          <motion.span
            whileHover={{ scale: 1.22 }}
            whileTap={{ scale: 0.85 }}
            className={shake ? styles.bell : ''}
            style={{ display: 'inline-block' }}
          >
            <ShoppingBag style={{ height: '2.2rem', width: '2.2rem' }} />
          </motion.span>
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs leading-5 text-center">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Abrir carrito</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] p-0 [&>button:last-child]:hidden">
        <Cart />
      </SheetContent>
    </Sheet>
  );
}
