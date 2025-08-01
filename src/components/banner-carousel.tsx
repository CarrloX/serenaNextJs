"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence, PanInfo } from "framer-motion";

// Banner data
const banners = [
  {
    image: "/images/banner1.jpg",
    caption: "¡Nuevos lanzamientos para tu rutina de belleza!"
  },
  {
    image: "/images/banner2.jpg",
    caption: "Descubre ofertas exclusivas en cuidado capilar"
  },
  {
    image: "/images/banner3.jpg",
    caption: "Productos naturales para tu piel, ¡conócelos!"
  }
];

export function BannerCarousel() {
  const [isMounted, setIsMounted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // 1: next, -1: prev
  const router = useRouter();

  // Set mounted state after component mounts
  useEffect(() => {
    setIsMounted(true);
    
    // Auto-advance slides
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % banners.length);
    }, 7000);
    
    return () => clearInterval(interval);
  }, []);

  // Handle dot navigation
  const goToSlide = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // Handle swipe gestures
  const handleSwipe = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 100;
    if (info.offset.x < -swipeThreshold) {
      // Swipe left - next
      setDirection(1);
      setCurrent(prev => (prev + 1) % banners.length);
    } else if (info.offset.x > swipeThreshold) {
      // Swipe right - previous
      setDirection(-1);
      setCurrent(prev => (prev - 1 + banners.length) % banners.length);
    }
  };

  // Handle click to navigate to kit-builder
  const handleBannerClick = () => {
    router.push('/kit-builder');
  };

  // Don't render on server
  if (!isMounted) {
    return (
      <div 
        className="relative w-full aspect-square max-w-full sm:max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto rounded-lg overflow-hidden shadow-lg bg-gray-200 animate-pulse"
        onClick={handleBannerClick}
      />
    );
  }

  return (
    <div 
      className="relative w-full aspect-square max-w-full sm:max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto rounded-lg overflow-hidden shadow-lg bg-card"
      style={{ touchAction: 'manipulation' }}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          className="absolute inset-0 w-full h-full cursor-pointer"
          custom={direction}
          initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
          transition={{ 
            x: { type: 'spring', stiffness: 300, damping: 30 },
            opacity: { duration: 0.3 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleSwipe}
          style={{ touchAction: 'pan-y' }}
          onClick={handleBannerClick}
        >
          <Image
            src={banners[current].image}
            alt={banners[current].caption}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Caption */}
          <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white text-center py-3 px-4 text-sm sm:text-base font-medium">
            {banners[current].caption}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation dots */}
      <div className="absolute right-2 top-2 flex gap-2">
        {banners.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToSlide(idx);
            }}
            className={`w-3 h-3 rounded-full transition-colors duration-300 z-10 ${
              idx === current ? "bg-primary" : "bg-white/70 hover:bg-primary/60"
            }`}
            aria-label={`Ir a la diapositiva ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
