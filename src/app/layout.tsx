import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { PreviewSwitcher } from "@/components/PreviewSwitcher";
import { CartDrawer, ProductModal, ToastHost } from "@/components/Overlays";

export const metadata: Metadata = {
  title: "TECHVERSE — Explore Your Home. Discover Your Tech.",
  description:
    "TECHVERSE is a room-based electronics store. Explore an interactive smart home and discover smarter technology for every corner of your home. Prices in Jordanian Dinars.",
  keywords: [
    "electronics",
    "smart home",
    "Jordan",
    "room based shopping",
    "TECHVERSE",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F9FC",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-warm text-ink antialiased">
        <Providers>
          {children}
          <CartDrawer />
          <ProductModal />
          <ToastHost />
          <PreviewSwitcher />
        </Providers>
      </body>
    </html>
  );
}
