"use client"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import type { Product } from "@/lib/products"
import { ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"

interface AddToCartButtonProps extends React.ComponentProps<typeof Button> {
  product: Product
  quantity?: number
}

export function AddToCartButton({ product, quantity = 1, className, ...props }: AddToCartButtonProps) {
  const { addToCart } = useCart()

  return (
    <Button
      className={cn("w-full", className)}
      onClick={() => addToCart(product, quantity)}
      {...props}
    >
      <ShoppingCart className="mr-2 h-4 w-4" />
      Añadir al Carrito
    </Button>
  )
}
