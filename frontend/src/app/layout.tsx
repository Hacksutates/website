import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { profile } from "@/data/links";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: {
    default: `${profile.name} — ${profile.role.toLowerCase()}`,
    template: `%s — ${profile.name}`,
  },
  description: `${profile.role} ${profile.name}. Онлайн-консультации, терапия и медитации. ${profile.tagline}`,
};

export const viewport: Viewport = {
  themeColor: "#f6f2f8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
