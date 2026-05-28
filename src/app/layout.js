import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  title: "Harmeen Green Tree Restuarants | حرمین گرین ٹری ریسٹورنٹ",
  description: "High-end cinematic and luxurious dining experience.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-dark text-brand-light">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
