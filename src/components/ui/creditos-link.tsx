"use client";

import Link from "next/link";

export function CreditosLink() {
  return (
    <Link 
      href="/creditos" 
      className="inline underline hover:text-primary text-primary font-semibold"
    >
      Créditos del equipo
    </Link>
  );
}
