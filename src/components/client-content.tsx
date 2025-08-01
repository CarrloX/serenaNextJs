"use client";
import { usePathname } from 'next/navigation';
import KitBuilder from '@/app/kit-builder/page';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { InformativeCard } from '@/components/informative-card';
import { BannerCarousel } from '@/components/banner-carousel';
import { ProductCard } from '@/components/product-card';

export default function ClientContent({ featuredProducts, children }: { featuredProducts: any[], children?: React.ReactNode }) {
  const pathname = usePathname();
  
  // Special routes that have their own layout
  if (pathname === '/kit-builder') {
    return <KitBuilder />;
  }
  
  // Home page - show featured products and other sections
  if (pathname === '/') {
    return (
      <div className="space-y-16 relative">
        <BannerCarousel />
        <InformativeCard />
        <section>
          <h2 className="text-3xl font-headline font-bold text-center mb-8">Productos Destacados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} category={product.category} />
            ))}
          </div>
        </section>
        <ScrollToTopButton />
      </div>
    );
  }
  
  // For all other routes, show their content
  return (
    <div className="space-y-16 relative">
      {children}
      <ScrollToTopButton />
    </div>
  );
}
