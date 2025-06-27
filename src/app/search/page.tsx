import { ProductCard } from "@/components/product/product-card";
import { products } from "@/lib/products";
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SearchPage({ searchParams }: { searchParams?: { q?: string } }) {
  const query = searchParams?.q || '';
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) || 
    p.description.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div>
      <h1 className="text-4xl font-headline font-bold mb-8 text-center">
        {query ? `Resultados de Búsqueda para "${query}"` : 'Buscar Productos'}
      </h1>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground">No se encontraron productos que coincidan con tu búsqueda.</p>
          <Button asChild className="mt-6">
            <Link href="/products">Ver Todos los Productos</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
