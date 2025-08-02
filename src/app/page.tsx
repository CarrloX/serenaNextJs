import { Hero } from "../components/hero";
import { ProductGrid } from "../components/product-grid";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-8 text-center">Nuestros Productos</h2>
        <ProductGrid />
      </section>
    </main>
  );
}
