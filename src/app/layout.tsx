import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ['200', '300', '400', '600', '700', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Design Token Demo",
  description: "Next.js app with Angular design tokens integration",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sourceSans.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
