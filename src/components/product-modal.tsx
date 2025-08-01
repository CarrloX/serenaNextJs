"use client";
import React from "react";
import { useCart } from "@/hooks/use-cart";

export interface ProductModalProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    image?: string;
  };
  category: "piel" | "cabello";
  open: boolean;
  onClose: () => void;
}

export function ProductModal({ product, category, open, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  if (!open) return null;
  console.log('ProductModal abierto para:', product?.id, product?.name);
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full relative">
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          onClick={onClose}
        >
          ✕
        </button>
        {product.image && (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-cover rounded mb-4"
          />
        )}
        <h2 className="text-xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-700 mb-2">{product.description}</p>
        <div className="text-lg font-semibold mb-4">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.price)} <span className="text-xs font-semibold">COP</span></div>
        <button
          className="w-full bg-primary text-white py-2 rounded hover:bg-primary/90 transition"
          onClick={() => {
            addToCart({
              ...product,
              image: product.image ?? "",
              ingredients: [],
              usage: "",
              category,
              tags: [],
              dataAiHint: "",
            }, 1);
            onClose();
          }}
        >
          Añadir al carrito
        </button>
      </div>
    </div>
  );
}
