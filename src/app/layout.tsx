import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Architect's Studio — See your property before you build it",
    template: "%s · Architect's Studio",
  },
  description:
    "Architect's Studio is the architecture practice of Vibhor Garg, who has designed hotels for close to 15 years. Design, 3D renders and construction-ready drawings for Airbnbs, homestays and boutique stays of up to 25 rooms.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
