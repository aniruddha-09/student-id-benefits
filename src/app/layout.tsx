import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Student ID Benefits: see what your student ID gets you", template: "%s | Student ID Benefits" },
  description: "Fill in a student ID card and see the free software, travel passes, flight fares and discounts you can get as a student in India.",
};
export const viewport: Viewport = { themeColor: "#0c6b50" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="top"><Link href="/" className="brand">Student ID Benefits</Link><Link href="/about">About</Link></header>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
