import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products.js';

const CartContext = createContext(null);
const KEY = 'brand-cart-v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
  });

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* storage unavailable */ }
  }, [items]);

  const add = (product, size, color, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id && i.size === size && i.color === color);
      if (found) return prev.map((i) => (i === found ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { id: product.id, size, color, qty }];
    });
  };

  const update = (index, qty) => {
    setItems((prev) => prev.map((i, n) => (n === index ? { ...i, qty: Math.max(1, qty) } : i)));
  };

  const remove = (index) => setItems((prev) => prev.filter((_, n) => n !== index));
  const clear = () => setItems([]);

  const lines = useMemo(
    () => items.map((i) => ({ ...i, product: PRODUCTS.find((p) => p.id === i.id) })).filter((l) => l.product),
    [items]
  );
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.qty * l.product.price, 0);

  return (
    <CartContext.Provider value={{ lines, add, update, remove, clear, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
