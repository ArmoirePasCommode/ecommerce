import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  CART_COOKIE_MAX_AGE,
  CART_COOKIE_NAME,
  parseCart,
  serializeCart,
  type CartItem,
} from "@/lib/cart";

function setCartCookie(response: NextResponse, cart: CartItem[]) {
  response.cookies.set(CART_COOKIE_NAME, serializeCart(cart), {
    maxAge: CART_COOKIE_MAX_AGE,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
}

export async function GET() {
  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get(CART_COOKIE_NAME)?.value);
  return NextResponse.json({ items: cart });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Omit<CartItem, "quantity">;
  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get(CART_COOKIE_NAME)?.value);

  const existing = cart.find((item) => item.id === body.id);
  const updated = existing
    ? cart.map((item) =>
        item.id === body.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    : [...cart, { ...body, quantity: 1 }];

  const response = NextResponse.json({ items: updated });
  setCartCookie(response, updated);
  return response;
}

export async function PATCH(request: Request) {
  const { id, quantity } = (await request.json()) as {
    id: string;
    quantity: number;
  };

  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get(CART_COOKIE_NAME)?.value);

  const updated =
    quantity <= 0
      ? cart.filter((item) => item.id !== id)
      : cart.map((item) =>
          item.id === id ? { ...item, quantity: Math.min(quantity, 99) } : item
        );

  const response = NextResponse.json({ items: updated });
  setCartCookie(response, updated);
  return response;
}

export async function DELETE(request: Request) {
  const { id } = (await request.json()) as { id: string };
  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get(CART_COOKIE_NAME)?.value);
  const updated = cart.filter((item) => item.id !== id);

  const response = NextResponse.json({ items: updated });
  setCartCookie(response, updated);
  return response;
}

export type { CartItem };
