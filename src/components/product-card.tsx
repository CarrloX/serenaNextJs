"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import type { Product } from '@/lib/products';
import { Card, CardContent } from '@/components/ui/card';
import { AddToCartButton } from './add-to-cart-button';
import { ProductModal } from './product-modal';

interface ProductCardProps {
  product: Product;
  category: 'piel' | 'cabello';
}

export function ProductCard({ product, category }: ProductCardProps) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(true);
    console.log('Card clickeada:', product.id, product.name);
  };

  return (
    <>
      <Card className="group overflow-hidden rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300">
        <CardContent className="p-0">
          <div className="aspect-square overflow-hidden cursor-pointer" onClick={handleOpen}>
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
            <p className="text-muted-foreground mt-1">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.price)} <span className="text-xs font-semibold">COP</span></p>
          </div>
        </CardContent>
        <div className="p-4 pt-0">
          <AddToCartButton product={product} />
        </div>
      </Card>
      <ProductModal product={product} category={category} open={open} onClose={() => setOpen(false)} />
    </>
  );
}
