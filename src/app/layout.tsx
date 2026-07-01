import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono, Dancing_Script } from "next/font/google";
import "./globals.css";
import Header, { HeaderFallback } from "@/components/Header";
import Footer, { FooterFallback } from "@/components/Footer";
import WebVitals from "@/components/WebVitals";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "My Supa Store",
    template: "%s | My Supa Store",
  },
  description: "A Next.js e-commerce application",
  keywords: ["ecommerce", "store", "products", "shopping"],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "My Supa Store",
    description: "A Next.js e-commerce application",
    type: "website",
    locale: "en_US",
    siteName: "My Supa Store",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Mon super store",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <WebVitals />
        <ServiceWorkerRegister />
        <Suspense fallback={<HeaderFallback />}>
          <Header />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={<FooterFallback />}>
          <Footer />
        </Suspense>
      </body>
    </html>
  );
}
