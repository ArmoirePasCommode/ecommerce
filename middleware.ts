import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/auth";
import { isLocale, parseAcceptLanguage } from "@/i18n/config";

function applyLocale(
  request: NextRequest,
  response: NextResponse
): NextResponse {
  const existingLocale = request.cookies.get("NEXT_LOCALE")?.value;

  if (isLocale(existingLocale)) {
    return response;
  }

  const locale = parseAcceptLanguage(request.headers.get("accept-language"));
  response.cookies.set("NEXT_LOCALE", locale, {
    path: "/",
    sameSite: "lax",
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 365,
  });

  return response;
}

function applyAbTest(
  request: NextRequest,
  response: NextResponse
): NextResponse {
  const forcedVariant = request.nextUrl.searchParams.get("ab_prefetch");
  const existingVariant = request.cookies.get("ab_variant")?.value;

  let variant: string;

  if (forcedVariant === "A" || forcedVariant === "B") {
    variant = forcedVariant;
  } else if (existingVariant === "A" || existingVariant === "B") {
    variant = existingVariant;
  } else {
    variant = Math.random() < 0.5 ? "A" : "B";
  }

  response.cookies.set("ab_variant", variant, {
    path: "/",
    sameSite: "lax",
    httpOnly: false,
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}

export default auth(
  (
    req: NextRequest & {
      auth: { user?: { role?: string } } | null;
    }
  ) => {
    const response = NextResponse.next();

    applyLocale(req, response);
    applyAbTest(req, response);

    if (req.nextUrl.pathname.startsWith("/admin")) {
      const session = req.auth;
      const isAdmin = session?.user?.role === "admin";

      if (!isAdmin) {
        const url = req.nextUrl.clone();
        url.pathname = "/";
        return NextResponse.redirect(url);
      }
    }

    return response;
  }
);

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|api/auth|sw.js|manifest.json|icons).*)",
  ],
};
