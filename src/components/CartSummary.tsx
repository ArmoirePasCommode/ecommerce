import { cookies } from "next/headers";
import { CART_COOKIE_NAME, parseCart } from "@/lib/cart";
import CartWidget from "@/components/CartWidget";
import { getLocale } from "@/i18n/get-locale";
import { getDictionary, t } from "@/i18n/get-dictionary";

export default async function CartSummary() {
  const cookieStore = await cookies();
  const cart = parseCart(cookieStore.get(CART_COOKIE_NAME)?.value);
  const locale = await getLocale();
  const dictionary = getDictionary(locale);
  const priceLocale = locale === "fr" ? "fr-FR" : "en-US";

  return (
    <CartWidget
      initialItems={cart}
      priceLocale={priceLocale}
      labels={{
        title: t(dictionary, "cart", "title"),
        empty: t(dictionary, "cart", "empty"),
        total: t(dictionary, "cart", "total"),
        checkout: t(dictionary, "cart", "checkout"),
        checkoutMessage: t(dictionary, "cart", "checkoutMessage"),
        remove: t(dictionary, "cart", "remove"),
        close: t(dictionary, "cart", "close"),
        decrease: t(dictionary, "cart", "decrease"),
        increase: t(dictionary, "cart", "increase"),
        openCart: t(dictionary, "cart", "openCart"),
      }}
    />
  );
}
