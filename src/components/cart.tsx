
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';

export function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, cartCount } = useCart();

  return (
    <div className="flex flex-col h-full">
      <SheetHeader className="px-6 pt-6 pb-4">
        <div className="inline-flex items-center gap-2">
          <SheetTitle className="font-headline text-2xl bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-6 py-2 rounded-full shadow-sm">
            Tu carrito
            <span className="ml-2 bg-white text-purple-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
              {cartCount}
            </span>
          </SheetTitle>
        </div>
      </SheetHeader>
      <Separator />
      {cartItems.length > 0 ? (
        <>
          <ScrollArea className="flex-grow">
            <div className="p-6 space-y-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="relative h-24 w-24 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      data-ai-hint={item.dataAiHint}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <Link href={`/products/${item.id}`} className="font-semibold hover:underline">
                      {item.name}
                    </Link>
                    <p className="text-muted-foreground text-sm">${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        className="h-8 w-14 text-center"
                        value={item.quantity}
                        onChange={(e) => {
                           const quantity = parseInt(e.target.value, 10);
                           if (!isNaN(quantity) && quantity >= 0) {
                             updateQuantity(item.id, quantity);
                           }
                        }}
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="p-6 bg-card border-t mt-auto">
            <div className="w-full space-y-4">
                <div className="flex justify-between font-semibold text-lg">
                    <span>Subtotal</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>
                <p className="text-sm text-muted-foreground">Shipping and taxes calculated at checkout.</p>
                <Button size="lg" className="w-full">Proceed to Checkout</Button>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center p-6">
          <ShoppingCart className="h-20 w-20 text-muted-foreground/50" />
          <h3 className="font-headline text-xl mt-4">Your cart is empty</h3>
          <p className="text-muted-foreground mt-2">Add some products to get started.</p>
          <Button asChild className="mt-6">
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
