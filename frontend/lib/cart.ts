import type { Product } from "@/types/product";

export type CartLine = {
  productId: string;
  title: string;
  price: number;
  qty: number;
  image?: string;
};

const KEY = "minicart_v1";

export function getCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function setCart(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
}

export function addToCart(product: Product, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex((c) => c.productId === product._id);

  if (idx >= 0) cart[idx].qty += qty;
  else
    cart.push({
      productId: product._id,
      title: product.title,
      price: product.price,
      qty,
      image: product.images?.[0]
    });

  setCart(cart);
  return cart;
}

export function updateQty(productId: string, qty: number) {
  const cart = getCart();
  const next = cart
    .map((c) => (c.productId === productId ? { ...c, qty } : c))
    .filter((c) => c.qty > 0);
  setCart(next);
  return next;
}

export function clearCart() {
  setCart([]);
}
