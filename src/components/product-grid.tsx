import { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

// This would typically come from your API or data fetching
const mockProducts: Product[] = [
  {
    id: "1",
    name: "Crema Hidratante",
    description: "Hidratación intensiva con ingredientes naturales",
    price: 29.99,
    image: "/images/crema-hidratante.jpg",
    category: "piel",
    ingredients: ["Aloe Vera", "Aceite de Almendras", "Manteca de Karité"],
    usage: "Aplicar sobre la piel limpia por la mañana y/o noche",
    tags: ["hidratante", "natural", "piel seca"],
    dataAiHint: "crema hidratante natural"
  },
  {
    id: "2",
    name: "Shampoo Sólido",
    description: "Limpia y cuida tu cabello sin químicos agresivos",
    price: 19.99,
    image: "/images/shampoo-solido.jpg",
    category: "cabello",
    ingredients: ["Aceite de Coco", "Aceite de Ricino", "Aceites Esenciales"],
    usage: "Frotar sobre el cabello mojado hasta hacer espuma, enjuagar bien",
    tags: ["sólido", "sin sulfatos", "vegano"],
    dataAiHint: "shampoo solido natural"
  },
  {
    id: "3",
    name: "Aceite Corporal",
    description: "Nutrición profunda para tu piel",
    price: 24.99,
    image: "/images/aceite-corporal.jpg",
    category: "piel",
    ingredients: ["Aceite de Almendras", "Aceite de Jojoba", "Aceite de Rosa Mosqueta"],
    usage: "Aplicar sobre la piel húmeda después de la ducha",
    tags: ["hidratante", "nutritivo", "piel seca"],
    dataAiHint: "aceite corporal nutritivo"
  },
  {
    id: "4",
    name: "Jabón Artesanal",
    description: "Suave con la piel, duro con las impurezas",
    price: 9.99,
    image: "/images/jabon-artesanal.jpg",
    category: "piel",
    ingredients: ["Aceite de Oliva", "Aceite de Coco", "Miel"],
    usage: "Usar como jabón regular para manos y cuerpo",
    tags: ["artesanal", "natural", "múltiples usos"],
    dataAiHint: "jabon artesanal natural"
  },
];

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {mockProducts.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          category={product.category as 'piel' | 'cabello'} 
        />
      ))}
    </div>
  );
}
