import type { Metadata } from "next";
import { Noto_Sans_JP, Lato } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "MARK VILLA SUWAKO - Luxury Resort",
  description: "A luxury private villa experience by Lake Suwa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${noto.variable} ${lato.variable} antialiased bg-white text-charcoal font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
