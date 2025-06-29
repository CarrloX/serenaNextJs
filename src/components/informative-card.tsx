import { Button } from '@/components/ui/button';
import Link from 'next/link';

export function InformativeCard() {
  return (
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
  );
}
