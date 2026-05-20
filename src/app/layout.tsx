import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bert Web",
  description: "A modern interactive Next.js homepage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
