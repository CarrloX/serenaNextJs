"use client";

import { useEffect, useState } from 'react';
import { products, type Product } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Skeleton } from '@/components/ui/skeleton';

export function AiRecommendations() {
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);

  useEffect(() => {
    // This runs only on the client, after hydration, to prevent a mismatch.
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setRecommendedProducts(shuffled.slice(0, 4));
  }, []); // Empty dependency array ensures this runs once on mount.

  return (
    <section className="bg-card p-8 rounded-lg">
      <h2 className="text-3xl font-headline font-bold text-center mb-8">Recommended For You</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {recommendedProducts.length > 0
          ? recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} category={product.category} />
            ))
          : Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-lg border bg-card text-card-foreground shadow-sm">
                <div className="p-0">
                  <div className="aspect-square overflow-hidden">
                    <Skeleton className="w-full h-full" />
                  </div>
                  <div className="p-4 border-t space-y-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/4" />
                  </div>
                </div>
                <div className="p-4 pt-0">
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
            ))}
      </div>
    </section>
  );
}
