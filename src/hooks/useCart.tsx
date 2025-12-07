"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Cart, cartItems as initialCartItems } from "@/constants/ConstData"

type CartContextType = {
  cart: Cart[]
  addToCart: (id: number, size: string, color: string, price: number) => void
  updateQuantity: (id: number, delta: number, price: number) => void
  removeVariant: (id: number, variantIndex: number) => void
  removeLastVariant: (id: number, price: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<Cart[]>(initialCartItems)

  const addToCart = (id: number, size: string, color: string, price: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id)
      if (existing) {
        const variantExists = existing.variants.findIndex((v) => v.size === size && v.color === color)
        if (variantExists >= 0) {
          return prev.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1, totalPrice: item.totalPrice + price } : item
          )
        }
        return prev.map((item) =>
          item.id === id
            ? { ...item, variants: [...item.variants, { size, color }], quantity: item.quantity + 1, totalPrice: item.totalPrice + price }
            : item
        )
      }
      return [...prev, { id, variants: [{ size, color }], quantity: 1, totalPrice: price }]
    })
  }

  const updateQuantity = (id: number, delta: number, price: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta
            if (newQty <= 0) return null
            let newVariants = item.variants
            if (delta < 0) {
              newVariants = item.variants.slice(0, -1)
            } else if (delta > 0 && item.variants.length > 0) {
              const lastVariant = item.variants[item.variants.length - 1]
              newVariants = [...item.variants, lastVariant]
            }
            return { ...item, variants: newVariants, quantity: newQty, totalPrice: item.totalPrice + price }
          }
          return item
        })
        .filter(Boolean) as Cart[]
    )
  }

  const removeVariant = (id: number, variantIndex: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newVariants = item.variants.filter((_, i) => i !== variantIndex)
            if (newVariants.length === 0) return null
            return { ...item, variants: newVariants }
          }
          return item
        })
        .filter(Boolean) as Cart[]
    )
  }

  const removeLastVariant = (id: number, price: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newVariants = item.variants.slice(0, -1)
            if (newVariants.length === 0) return null
            return { ...item, variants: newVariants, quantity: item.quantity - 1, totalPrice: item.totalPrice - price }
          }
          return item
        })
        .filter(Boolean) as Cart[]
    )
  }

  return <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeVariant, removeLastVariant }}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
