"use client";
import React, { useEffect, useRef } from "react";
import { useCart } from "@/hooks/use-cart";
import Image from "next/image";
import { X, ShoppingCart, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";

export interface ProductModalProps {
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    image?: string;
    images?: string[];
    details?: string[];
    benefits?: string[];
  };
  category: "piel" | "cabello";
  open: boolean;
  onClose: () => void;
}

export function ProductModal({ product, category, open, onClose }: ProductModalProps) {
  const { addToCart } = useCart();
  const modalRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
  
  // Sample images for the carousel (in a real app, this would come from your product data)
  const productImages = product.images || (product.image ? [product.image] : []);
  
  // Close modal when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    
    // Close on Escape key
    function handleEscapeKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscapeKey);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
      document.body.style.overflow = 'unset';
    };
  }, [open, onClose]);
  
  const handleAddToCart = () => {
    addToCart({
      ...product,
      image: product.image ?? "",
      ingredients: [],
      usage: "",
      category,
      tags: [],
      dataAiHint: "",
    }, 1);
    // Show feedback (could be a toast notification)
    console.log('Producto añadido al carrito:', product.name);
  };
  
  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === productImages.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? productImages.length - 1 : prevIndex - 1
    );
  };
  
  if (!open) return null;

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: '#9ca3af #f3f4f6',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-gray-100 transition-colors shadow-md z-10"
          aria-label="Cerrar modal"
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>
        
        <div className="md:flex">
          {/* Image Gallery */}
          <div className="md:w-1/2 relative bg-gray-50">
            {productImages.length > 0 ? (
              <div className="relative h-80 md:h-full">
                <Image
                  src={productImages[currentImageIndex]}
                  alt={`${product.name} - Imagen ${currentImageIndex + 1}`}
                  fill
                  className="object-contain p-4"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                
                {productImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all"
                      aria-label="Imagen anterior"
                    >
                      <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-all"
                      aria-label="Siguiente imagen"
                    >
                      <ChevronRight className="w-6 h-6 text-gray-700" />
                    </button>
                    
                    {/* Image Indicators */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                      {productImages.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            index === currentImageIndex 
                              ? 'w-6 bg-primary' 
                              : 'bg-gray-300 hover:bg-gray-400'
                          }`}
                          aria-label={`Ir a la imagen ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="h-80 md:h-full flex items-center justify-center bg-gray-100">
                <span className="text-gray-400">Sin imagen disponible</span>
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="p-6 md:p-8 md:w-1/2">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full mb-2">
                  {category === 'piel' ? 'Cuidado de la Piel' : 'Cuidado Capilar'}
                </span>
                <h1 
                  id="modal-title"
                  className="text-2xl md:text-3xl font-bold text-gray-900 mb-2"
                >
                  {product.name}
                </h1>
              </div>
              
              <div className="flex gap-2">
                <button 
                  className="p-2 text-gray-500 hover:text-primary transition-colors"
                  aria-label="Guardar en favoritos"
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button 
                  className="p-2 text-gray-500 hover:text-primary transition-colors"
                  aria-label="Compartir producto"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="mb-6">
              <div className="text-2xl font-bold text-primary mb-2">
                {new Intl.NumberFormat('es-CO', { 
                  style: 'currency', 
                  currency: 'COP', 
                  minimumFractionDigits: 0 
                }).format(product.price)}
              </div>
              {product.price > 100000 && (
                <div className="text-sm text-green-600 font-medium">
                  ¡Envío gratis en esta compra!
                </div>
              )}
            </div>
            
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Descripción</h3>
              <p className="text-gray-600 mb-4">{product.description}</p>
              
              {product.details && product.details.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Detalles:</h4>
                  <ul className="space-y-1">
                    {product.details.map((detail, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {product.benefits && product.benefits.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Beneficios:</h4>
                  <ul className="space-y-1">
                    {product.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-2">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => {
                  handleAddToCart();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors shadow-lg hover:shadow-xl"
              >
                <ShoppingCart className="w-5 h-5" />
                Añadir al carrito
              </button>
              
              <button
                onClick={() => {
                  handleAddToCart();
                  // In a real app, you would navigate to the checkout
                  console.log('Ir a pagar');
                }}
                className="w-full bg-white border-2 border-primary text-primary hover:bg-primary/5 py-4 px-6 rounded-xl font-semibold text-lg transition-colors"
              >
                Comprar ahora
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Envío gratuito en pedidos superiores a $100.000</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Devolución gratuita dentro de los 30 días</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
