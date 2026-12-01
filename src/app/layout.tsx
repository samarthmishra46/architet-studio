import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Architect's Studio — See your property before you build it",
  description:
    "Book a 30-minute consultation with Vibhor Garg, an architect who has designed hotels for close to 15 years. See your property exactly as guests will see it, before you build it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
