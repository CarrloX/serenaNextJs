import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartProvider } from '@/hooks/use-cart';
import { TransitionProvider } from '@/components/layout/transition-provider';
import { ProductCard } from '@/components/product/product-card';
import { products } from '@/lib/products';
import ClientContent from '@/components/client-content';

export const metadata: Metadata = {
  title: 'Serena',
  description: 'Tu espacio de belleza y bienestar.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const featuredProducts = products.slice(0, 4);
  const pathname = typeof window === 'undefined' ? '' : require('next/navigation').usePathname?.() || '';
  // Para evitar problemas de hydration, movemos la lógica a un componente client-side
  return (
    <html lang="es" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <CartProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <TransitionProvider>
                <ClientContent featuredProducts={featuredProducts}>
                  {children}
                </ClientContent>
              </TransitionProvider>
            </main>
            <Footer />
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );

}

// Componente client-side para usar usePathname
// Este archivo es server component, así que el client component debe ir en un archivo aparte
