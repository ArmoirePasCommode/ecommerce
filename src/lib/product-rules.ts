export function formatPrice(price: number, locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function isInStock(stock: number): boolean {
  return stock > 0;
}
