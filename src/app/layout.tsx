import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Salman Builders | Buy, Sell, Build & Invest in Real Estate",
    description:
      "Salman Builders offers premium houses, plots and construction services. Buy, sell, build and invest in real estate with confidence.",
    keywords:
      "Salman Builders, real estate, houses, plots, property dealer, construction, Lahore, Pakistan",
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} bg-white text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}
