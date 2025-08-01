"use client";
import React from "react";

const integrantes = [
  {
    nombre: "Carlos Pérez",
    foto: "/images/carlos.jpg",
    frase: "La belleza es el reflejo de nuestro esfuerzo colectivo."
  },
  {
    nombre: "Ana Gómez",
    foto: "/images/ana.jpg",
    frase: "Cada detalle cuenta para crear algo especial."
  },
  {
    nombre: "Luis Rodríguez",
    foto: "/images/luis.jpg",
    frase: "Innovar es crecer juntos."
  }
];

export default function CreditosPage() {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-8">Créditos del Proyecto</h1>
      <p className="text-center text-lg mb-12">Este proyecto fue realizado con dedicación y pasión por nuestro equipo. ¡Gracias por confiar en nosotros!</p>
      {/* LOG VISUAL DE RENDER */}
      <div className="mb-6 px-4 py-2 bg-green-100 border border-green-400 rounded text-green-800 text-center font-semibold">
        La página de créditos se ha renderizado correctamente.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {integrantes.map((i) => (
          <div key={i.nombre} className="flex flex-col items-center">
            <img src={i.foto} alt={i.nombre} className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary" />
            <h2 className="text-xl font-semibold mb-2">{i.nombre}</h2>
            <p className="italic text-muted-foreground text-center">{i.frase}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
