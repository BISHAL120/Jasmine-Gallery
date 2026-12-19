import type { Metadata } from "next";
import "./globals.css";
import CartProvider from "@/components/CartProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "Jasmine Gallery";

export const metadata: Metadata = {
  title: `${siteName} — Women's Clothing, Three Piece & More`,
  description: "Shop three-piece sets, dresses, panjabi and accessories online in Bangladesh with Cash on Delivery.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
