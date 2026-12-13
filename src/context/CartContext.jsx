import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const CART_STORAGE_KEY = 'thriftloop_cart'

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore storage errors
    }
  }, [items])

  function addItem(product, qty = 1) {
    if (!product || product.stock <= 0) return
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id)
      const maxStock = Number(product.stock) || 1
      if (existing) {
        const nextQty = Math.min(maxStock, existing.quantity + qty)
        return prev.map((i) => (i.product.id === product.id ? { ...i, product, quantity: nextQty } : i))
      }
      return [...prev, { product, quantity: Math.min(maxStock, Math.max(1, qty)) }]
    })
  }

  function updateQuantity(productId, qty) {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => i.product.id !== productId)
      return prev.map((i) => {
        if (i.product.id !== productId) return i
        const maxStock = Number(i.product.stock) || 1
        return { ...i, quantity: Math.min(maxStock, qty) }
      })
    })
  }

  function removeItem(productId) {
    setItems((prev) => prev.filter((i) => i.product.id !== productId))
  }

  function clearCart() {
    setItems([])
  }

  const totalItems = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.product.selling_price || 0) * item.quantity, 0),
    [items]
  )

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, totalItems, subtotal]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

