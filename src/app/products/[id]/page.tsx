
"use client";
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/products';
import { AddToCartButton } from '@/components/cart/add-to-cart-button';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"


export default function ProductDetailPage({ params }: { params: { id: string } }) {
  console.log('params.id:', params.id);
  const product = products.find(p => p.id === params.id);
  console.log('producto encontrado:', product);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
      <div className="aspect-square rounded-lg bg-card overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          width={800}
          height={800}
          data-ai-hint={product.dataAiHint}
          className="object-cover w-full h-full"
          priority
        />
      </div>

      <div className="flex flex-col">
        <h1 className="text-4xl lg:text-5xl font-headline font-bold">{product.name}</h1>
        <p className="text-3xl mt-2 text-primary-foreground font-semibold">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.price)} <span className="text-base font-semibold">COP</span></p>
        
        <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="secondary">{product.category}</Badge>
            {product.tags.map(tag => (
                <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
        </div>

        <p className="mt-6 text-lg text-muted-foreground">{product.description}</p>

        <div className="mt-8">
          <AddToCartButton product={product} size="lg" />
        </div>

        <Accordion type="single" collapsible className="w-full mt-8" defaultValue="description">
            <AccordionItem value="description">
                <AccordionTrigger className="text-lg font-semibold">Descripción</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                   {product.description}
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="ingredients">
                <AccordionTrigger className="text-lg font-semibold">Ingredientes</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                    <ul className="list-disc pl-5 space-y-1">
                        {product.ingredients.map(ing => <li key={ing}>{ing}</li>)}
                    </ul>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="usage">
                <AccordionTrigger className="text-lg font-semibold">Modo de Uso</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground leading-relaxed">
                   {product.usage}
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
