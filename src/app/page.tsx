import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ProductCard } from '@/components/product/product-card';
import { products } from '@/lib/products';
import { AiRecommendations } from '@/components/ai/ai-recommendations';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-16">
      <section className="relative text-center bg-card p-8 md:p-16 rounded-lg overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 opacity-50 z-0"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight text-primary-foreground">
            Descubre Tu Florecer Natural
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Esenciales de cuidado de la piel y el cabello, diseñados para resaltar tu resplandor interior.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/products">Comprar Todos los Productos</Link>
          </Button>
        </div>
      </section>
      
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
  );
}
