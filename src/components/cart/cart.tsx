"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/hooks/use-cart';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, Trash2, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export function Cart() {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, cartCount } = useCart();

  return (
    <div className="flex flex-col h-full">
      <SheetHeader className="px-6 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <SheetTitle className="font-headline text-2xl bg-gradient-to-r from-pink-50 to-rose-50 text-pink-700 px-6 py-2 rounded-full shadow-sm flex items-center gap-2">
            <span>Tu carrito</span>
            <span className="bg-white text-pink-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-medium">
              {cartCount}
            </span>
          </SheetTitle>
          <SheetPrimitive.Close asChild>
            <motion.button 
              className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg"
              aria-label="Cerrar carrito"
              whileHover={{ 
                scale: 1.1,
                rotate: 90,
                backgroundColor: 'hsl(var(--primary)/0.9)'
              }}
              whileTap={{ 
                scale: 0.95,
                rotate: 0,
                backgroundColor: 'hsl(var(--primary)/0.8)'
              }}
              transition={{
                type: 'spring',
                stiffness: 400,
                damping: 15
              }}
            >
              <motion.span
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 180 }}
                transition={{ type: 'spring', stiffness: 500 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.span>
            </motion.button>
          </SheetPrimitive.Close>
        </div>
      </SheetHeader>
      {cartItems.length > 0 ? (
        <>
          <ScrollArea className="flex-grow">
            <div className="p-6 space-y-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-start gap-4 py-2 border-b last:border-b-0">
                  <div className="relative h-20 w-20 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      data-ai-hint={item.dataAiHint}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <Link href={`/products/${item.id}`} className="font-semibold hover:underline text-base">
                      {item.name}
                    </Link>
                    <p className="text-muted-foreground text-sm">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(item.price)} <span className="text-xs font-semibold">COP</span></p>
                    <div className="flex items-center gap-2 mt-2">
                      <motion.button
                        aria-label="Disminuir cantidad"
                        className="flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-lg w-9 h-9 transition disabled:opacity-50 disabled:cursor-not-allowed border border-gray-300"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        whileHover={{ scale: 1.22 }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <Minus className="h-5 w-5" />
                      </motion.button>
                      <span className="w-10 text-center text-lg font-medium select-none">
                        {item.quantity}
                      </span>
                      <motion.button
                        aria-label="Aumentar cantidad"
                        className="flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-lg w-9 h-9 transition border border-gray-300"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        whileHover={{ scale: 1.22 }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <Plus className="h-5 w-5" />
                      </motion.button>
                      <motion.button
                        aria-label="Eliminar producto"
                        className="ml-4 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200 text-destructive w-9 h-9 transition border border-red-300"
                        onClick={() => removeFromCart(item.id)}
                        whileHover={{ scale: 1.22 }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <Trash2 className="h-5 w-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
          <SheetFooter className="p-6 bg-card border-t mt-auto">
            <div className="w-full space-y-4">
                <div className="flex justify-between font-semibold text-lg">
                    <span>Subtotal</span>
                    <span>{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(totalPrice)} <span className="text-xs font-semibold">COP</span></span>
                </div>
                <p className="text-sm text-muted-foreground">El envío y los impuestos se calculan al finalizar la compra.</p>
                <motion.button
                  className="w-full h-11 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-8 py-2"
                  onClick={() => {
                    const numeroWhatsapp = '573001234567'; // Cambia por el número deseado
                    const productos = cartItems.map(item => `• ${item.name} x${item.quantity}`).join('%0A');
                    const mensaje = `¡Hola! Quiero realizar el siguiente pedido:%0A${productos}`;
                    const url = `https://wa.me/${573116772510}?text=${mensaje}`;
                    window.open(url, '_blank');
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Proceder al pago
                </motion.button>
            </div>
          </SheetFooter>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center h-full text-center p-6">
          <ShoppingCart className="h-20 w-20 text-muted-foreground/50" />
          <h3 className="font-headline text-xl mt-4">Tu carrito está vacío</h3>
          <p className="text-muted-foreground mt-2">Agrega productos para empezar.</p>
          <Button asChild className="mt-6">
            <Link href="/products">Seguir comprando</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
