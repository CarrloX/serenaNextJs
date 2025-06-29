import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Navbar } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { CartProvider } from '@/hooks/use-cart';
import { TransitionProvider } from '@/components/layout/transition-provider';
import { ProductCard } from '@/components/product/product-card';
import { products } from '@/lib/products';
import { AiRecommendations } from '@/components/ai/ai-recommendations';
import { InformativeCard } from '@/components/informative-card';
import { BannerCarousel } from '@/components/banner-carousel';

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
                <div className="space-y-16">
                  <BannerCarousel />
                  <InformativeCard />
                  <section>
                    <h2 className="text-3xl font-headline font-bold text-center mb-8">Productos Destacados</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                      {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>
                  </section>
                  <AiRecommendations />
                </div>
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
