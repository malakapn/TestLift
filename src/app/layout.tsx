import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GlobalNav } from "@/components/global-nav";

// Bundled latin files. next/font/google fetches CSS at build time, and Google
// sometimes returns extensionless font URLs that crash `next build`.
const syne = localFont({
  src: "./fonts/syne-latin.woff2",
  weight: "700 800",
  variable: "--font-heading",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  weight: "300 500",
  variable: "--font-body",
  display: "swap",
});

const dmMono = localFont({
  src: [
    { path: "./fonts/dm-mono-400-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-mono-500-latin.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TestLift - AI test automation",
  description: "Turn manual test cases into Selenium scripts in minutes.",
  other: {
    "color-scheme": "dark",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" style={{ colorScheme: "dark" }}>
      <body className={`${syne.variable} ${dmSans.variable} ${dmMono.variable} min-h-full antialiased`}>
        <GlobalNav />
        <div className="pt-14">{children}</div>
      </body>
    </html>
  );
}
