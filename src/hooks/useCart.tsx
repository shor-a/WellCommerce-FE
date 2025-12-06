"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Cart, cartItems as initialCartItems } from "@/constants/ConstData"

type CartContextType = {
  cart: Cart[]
  updateQuantity: (id: number, delta: number, price: number) => void
  removeItem: (id: number) => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<Cart[]>(initialCartItems)

  const updateQuantity = (id: number, delta: number, price: number) => {
    setCart((prev) =>
      prev
        .filter((item) => {
          if (item.id === id) {
            return item.quantity + delta > 0
          }
          return true
        })
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta, totalPrice: item.totalPrice + price } : item))
    )
  }

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  return <CartContext.Provider value={{ cart, updateQuantity, removeItem }}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
