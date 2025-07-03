"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./banner-carousel.module.css";

// Puedes reemplazar estas rutas por imágenes de anuncios reales
const images = [
  "/images/banner1.jpg",
  "/images/banner2.jpg",
  "/images/banner3.jpg",
];

const captions = [
  "¡Nuevos lanzamientos para tu rutina de belleza!",
  "Descubre ofertas exclusivas en cuidado capilar",
  "Productos naturales para tu piel, ¡conócelos!",
];

export function BannerCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // 1: next, -1: prev

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const handleSwipe = (newDirection: number) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % images.length;
      } else {
        return (prev - 1 + images.length) % images.length;
      }
    });
  };

  const router = useRouter();
  return (
    <>
      <div
        className="relative w-full aspect-square max-w-full sm:max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl mx-auto rounded-lg overflow-hidden shadow-lg bg-card banner-carousel-root"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current}
            className="absolute inset-0 cursor-pointer"
            custom={direction}
            initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
            transition={{ x: { type: 'spring', stiffness: 300, damping: 30 }, opacity: { duration: 0.3 } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);
              if (swipe < -swipeConfidenceThreshold) {
                handleSwipe(1);
              } else if (swipe > swipeConfidenceThreshold) {
                handleSwipe(-1);
              }
            }}
            style={{ touchAction: 'pan-y' }}
            onClick={() => {
              console.log('Click en el carrusel, navegando a /kit-builder');
              router.replace('/kit-builder');
            }}
          >
            <Image
              src={images[current]}
              alt={captions[current]}
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 24rem, (max-width: 1024px) 28rem, (max-width: 1280px) 32rem, 36rem"
              priority
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white text-center py-3 px-2 text-base font-semibold">
          {captions[current]}
        </div>
        <div className="absolute right-2 top-2 flex gap-2">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Ver banner ${idx + 1}`}
              onClick={() => handleDotClick(idx)}
              className={`block w-4 h-4 rounded-full transition-colors duration-700 focus:outline-none focus:ring-2 focus:ring-primary/70 border-2 border-gray-800 shadow-md cursor-pointer ${
                idx === current ? "bg-primary" : "bg-white/70 hover:bg-primary/60"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
