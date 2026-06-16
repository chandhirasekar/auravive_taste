import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Auravive | Taste the Goodness of Nature",
  description: "Pure, natural, power-packed health products and organic superfoods. Boost your immunity, digestive health, and energy levels naturally with Auravive ABC Malt, Premium Moringa Powder, and Curry Leaves Mix.",
  keywords: ["Auravive", "Natural Health", "Superfoods", "Organic Supplements", "ABC Malt", "Moringa Powder", "Curry Leaves Mix"],
  icons: {
    icon: "/icon.jpg",
    shortcut: "/icon.jpg",
    apple: "/icon.jpg",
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-gray-900">{children}</body>
    </html>
  );
}

