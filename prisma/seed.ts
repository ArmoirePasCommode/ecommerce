import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import path from "path";

const adapter = new PrismaBetterSqlite3({
  url: path.join(process.cwd(), "dev.db"),
});
const prisma = new PrismaClient({ adapter });

async function main() {
  const products = [
    {
      slug: "wireless-headphones",
      name: "Wireless Headphones",
      price: 79.99,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      description:
        "Premium wireless headphones with active noise cancellation and 30-hour battery life.",
    },
    {
      slug: "mechanical-keyboard",
      name: "Mechanical Keyboard",
      price: 129.99,
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
      description:
        "Compact TKL mechanical keyboard with Cherry MX switches and RGB backlighting.",
    },
    {
      slug: "smart-watch",
      name: "Smart Watch",
      price: 199.99,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      description:
        "Feature-packed smartwatch with health monitoring, GPS, and AMOLED display.",
    },
    {
      slug: "portable-speaker",
      name: "Portable Speaker",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80",
      description:
        "Waterproof portable Bluetooth speaker with 360° surround sound.",
    },
    {
      slug: "laptop-stand",
      name: "Laptop Stand",
      price: 39.99,
      image:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80",
      description:
        "Ergonomic adjustable aluminum laptop stand for 10–17\" laptops.",
    },
    {
      slug: "usb-c-hub",
      name: "USB-C Hub",
      price: 49.99,
      image:
        "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=800&q=80",
      description:
        "7-in-1 USB-C hub with HDMI 4K, 3× USB-A, SD card, and 100W Power Delivery.",
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  console.log("Seeded", products.length, "products.");

  // Seed similar product relations (bidirectional)
  const similarPairs: [string, string][] = [
    ["wireless-headphones", "portable-speaker"],
    ["wireless-headphones", "smart-watch"],
    ["mechanical-keyboard", "usb-c-hub"],
    ["mechanical-keyboard", "laptop-stand"],
    ["smart-watch", "wireless-headphones"],
    ["portable-speaker", "wireless-headphones"],
    ["laptop-stand", "usb-c-hub"],
    ["usb-c-hub", "laptop-stand"],
  ];

  for (const [fromSlug, toSlug] of similarPairs) {
    const from = await prisma.product.findUnique({ where: { slug: fromSlug } });
    const to = await prisma.product.findUnique({ where: { slug: toSlug } });
    if (!from || !to) continue;
    await prisma.similarProduct.upsert({
      where: { productId_similarId: { productId: from.id, similarId: to.id } },
      update: {},
      create: { productId: from.id, similarId: to.id },
    });
  }

  console.log("Seeded similar product relations.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
