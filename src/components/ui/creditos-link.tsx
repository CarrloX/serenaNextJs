"use client";

import Link from "next/link";

export function CreditosLink() {
  return (
    <Link 
      href="/creditos" 
      className="inline underline hover:text-primary text-primary font-semibold ml-1"
      onClick={(e) => {
        e.preventDefault();
        window.location.href = '/creditos';
      }}
    >
      Créditos del equipo
    </Link>
  );
}
