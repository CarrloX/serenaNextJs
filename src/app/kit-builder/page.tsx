"use client";
import React from "react";
import { products } from "@/lib/products";
import { useCart } from "@/hooks/use-cart";

// Selección de productos y descuento personalizable
const SELECTED_PRODUCT_IDS = [products[0]?.id, products[1]?.id, products[2]?.id]; // Cambia los índices según los productos deseados
const DISCOUNT_PERCENT = 20; // Descuento en %

export default function KitBuilder() {
  const { addToCart } = useCart();
  // Obtener los productos seleccionados
  const selectedProducts = products.filter((p) => SELECTED_PRODUCT_IDS.includes(p.id));
  const subtotal = selectedProducts.reduce((acc, p) => acc + (p.price || 0), 0);
  const discount = subtotal * (DISCOUNT_PERCENT / 100);
  const total = subtotal - discount;

  // Handler para agregar el kit al carrito como un conjunto único
  const handleAddKitToCart = () => {
    const base = selectedProducts[0] || {};
    const kitProduct = {
      ...base,
      id: `kit-${SELECTED_PRODUCT_IDS.join('-')}`,
      name: `Kit personalizado x3` ,
      price: total,
      image: selectedProducts[0]?.image || '',
      isKit: true,
      kitProducts: selectedProducts.map(p => ({ id: p.id, name: p.name, price: p.price })),
      editable: false,
      // Se mantienen las propiedades requeridas por Product
    };
    addToCart(kitProduct, 1);
    // toast({ title: "Kit agregado al carrito" });
  };

  return (
    <div className="max-w-xl mx-auto py-12">
      <h1 className="text-3xl font-bold text-gray-700 mb-6 text-center">Kit Builder</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Productos en tu kit:</h2>
        <ul className="divide-y divide-gray-200 mb-4">
          {selectedProducts.map((product) => (
            <li key={product.id} className="py-3 flex items-center gap-4">
              {product.image && (
                <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
              )}
              <div>
                <div className="font-medium text-gray-800">{product.name}</div>
                <div className="text-gray-500 text-sm">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(product.price ?? 0)} <span className="text-xs font-semibold">COP</span></div>
              </div>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2 text-right">
          <div>Subtotal: <span className="font-semibold">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(subtotal)} <span className="text-xs font-semibold">COP</span></span></div>
          <div>Descuento ({DISCOUNT_PERCENT}%): <span className="font-semibold text-green-600">-{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(discount)} <span className="text-xs font-semibold">COP</span></span></div>
          <div className="text-lg font-bold">Total del kit: <span className="text-primary">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(total)} <span className="text-xs font-semibold">COP</span></span></div>
        </div>
        <button
          className="mt-6 w-full bg-primary text-white font-semibold py-2 px-4 rounded hover:bg-primary/90 transition"
          onClick={handleAddKitToCart}
        >
          Agregar kit al carrito
        </button>
      </div>
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="font-semibold mb-2">Resumen del kit:</h3>
        <ul className="list-disc pl-6 text-gray-700">
          {selectedProducts.map((product) => (
            <li key={product.id}>{product.name}</li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-gray-500">Este kit se agregará al carrito como un conjunto único y no podrá ser editado individualmente.</p>
      </div>
    </div>
  );
}
