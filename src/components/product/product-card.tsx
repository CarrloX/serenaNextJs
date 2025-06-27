
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/products';
import { Card, CardContent } from '@/components/ui/card';
import { AddToCartButton } from '@/components/cart/add-to-cart-button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
      <Link href={`/products/${product.id}`} className="block">
        <CardContent className="p-0">
          <div className="aspect-square overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              data-ai-hint={product.dataAiHint}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="p-4 border-t">
            <h3 className="font-headline text-lg font-semibold truncate">{product.name}</h3>
            <p className="text-muted-foreground mt-1">${product.price.toFixed(2)}</p>
          </div>
        </CardContent>
      </Link>
      <div className="p-4 pt-0">
        <AddToCartButton product={product} />
      </div>
    </Card>
  );
}
