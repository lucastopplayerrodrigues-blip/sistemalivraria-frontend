import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

function parsePrice(priceStr) {
  if (typeof priceStr === 'number') return priceStr
  if (!priceStr) return 0
  const cleaned = priceStr.toString().replace(/[R$\s\.]/g, '').replace(',', '.')
  const n = parseFloat(cleaned)
  return Number.isFinite(n) ? n : 0
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem('cart_items')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('cart_items', JSON.stringify(items))
    } catch {}
  }, [items])

  function addToCart(book) {
    setItems((prev) => {
      const found = prev.find((i) => i.id === book.id)
      if (found) {
        return prev.map((i) =>
          i.id === book.id ? { ...i, quantity: (i.quantity || 0) + 1 } : i,
        )
      }
      return [...prev, { ...book, quantity: 1 }]
    })
  }

  function removeFromCart(bookId) {
    setItems((prev) => prev.filter((i) => i.id !== bookId))
  }

  function updateQuantity(bookId, quantity) {
    if (quantity < 1) return
    setItems((prev) => prev.map((i) => (i.id === bookId ? { ...i, quantity } : i)))
  }

  function clearCart() {
    setItems([])
  }

  const count = items.reduce((sum, item) => sum + (item.quantity || 0), 0)
  const total = items.reduce(
    (sum, item) => sum + (item.quantity || 0) * parsePrice(item.price),
    0,
  )

  return (
    <CartContext.Provider
      value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, count, total }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}

export default CartContext
