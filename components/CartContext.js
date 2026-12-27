"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartCtx = createContext(null);
const KEY = "humaira-cart-v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setItems(JSON.parse(raw) || []);
    } catch (e) {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {}
  }, [items, ready]);

  function add(item) {
    setItems((prev) => {
      const key = `${item.id}|${item.color}|${item.size}`;
      const i = prev.findIndex((x) => `${x.id}|${x.color}|${x.size}` === key);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + (item.qty || 1) };
        return next;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
  }

  function remove(key) {
    setItems((prev) => prev.filter((x) => `${x.id}|${x.color}|${x.size}` !== key));
  }

  function setQty(key, qty) {
    setItems((prev) =>
      prev
        .map((x) => (`${x.id}|${x.color}|${x.size}` === key ? { ...x, qty: Math.max(1, qty) } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function clear() {
    setItems([]);
  }

  const count = useMemo(() => items.reduce((a, b) => a + b.qty, 0), [items]);
  const total = useMemo(() => items.reduce((a, b) => a + b.price * b.qty, 0), [items]);

  return (
    <CartCtx.Provider value={{ items, add, remove, setQty, clear, count, total, ready }}>
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart harus di dalam CartProvider");
  return ctx;
}

export function cartKey(item) {
  return `${item.id}|${item.color}|${item.size}`;
}
