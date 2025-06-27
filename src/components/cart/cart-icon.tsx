"use client";

import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { Cart } from '@/components/cart/cart';

export function CartIcon() {
  const { cartCount } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="relative h-16 w-16 p-0 flex items-center justify-center">
          <ShoppingBag style={{ height: '2.2rem', width: '2.2rem' }} />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs leading-5 text-center">
              {cartCount}
            </span>
          )}
          <span className="sr-only">Abrir carrito</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] p-0">
        <Cart />
      </SheetContent>
    </Sheet>
  );
}
