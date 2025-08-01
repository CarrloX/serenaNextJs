"use client";
import { usePathname } from 'next/navigation';
import KitBuilder from '@/app/kit-builder/page';
import { AiRecommendations } from '@/components/ai/ai-recommendations';
import { InformativeCard } from '@/components/informative-card';
import { BannerCarousel } from '@/components/banner-carousel';
import { ProductCard } from '@/components/product-card';

export default function ClientContent({ featuredProducts }: { featuredProducts: any[] }) {
  const pathname = usePathname();
  if (pathname === '/kit-builder') {
    return <KitBuilder />;
  }
  return (
    <div className="space-y-16">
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
      <AiRecommendations />
    </div>
  );
}
