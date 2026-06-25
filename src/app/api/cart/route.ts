import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

const COOKIE_NAME = "cart";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function parseCart(raw: string | undefined): CartItem[] {
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  const body = (await request.json()) as Omit<CartItem, "quantity">;
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;
  const cart = parseCart(raw);

  const existing = cart.find((item) => item.id === body.id);
  let updated: CartItem[];
  if (existing) {
    updated = cart.map((item) =>
      item.id === body.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  } else {
    updated = [...cart, { ...body, quantity: 1 }];
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, JSON.stringify(updated), {
    maxAge: COOKIE_MAX_AGE,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
  return response;
}

export async function DELETE(request: Request) {
  const { id } = (await request.json()) as { id: string };
  const cookieStore = await cookies();
  const raw = cookieStore.get(COOKIE_NAME)?.value;
  const cart = parseCart(raw);
  const updated = cart.filter((item) => item.id !== id);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, JSON.stringify(updated), {
    maxAge: COOKIE_MAX_AGE,
    path: "/",
    httpOnly: true,
    sameSite: "lax",
  });
  return response;
}
