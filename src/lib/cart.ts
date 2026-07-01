export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export const CART_COOKIE_NAME = "cart";
export const CART_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

export function parseCart(raw: string | undefined): CartItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item.id &&
        item.slug &&
        item.name &&
        typeof item.price === "number" &&
        typeof item.quantity === "number" &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function getCartTotals(cart: CartItem[]) {
  return cart.reduce(
    (acc, item) => {
      acc.totalItems += item.quantity;
      acc.totalPrice += item.price * item.quantity;
      return acc;
    },
    { totalItems: 0, totalPrice: 0 }
  );
}

export function serializeCart(cart: CartItem[]): string {
  return JSON.stringify(cart);
}
