import type { Metadata } from "next";
import { Encode_Sans, Open_Sans, Syncopate } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const encodeSans = Encode_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-encode-sans",
  display: "swap",
});

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-open-sans",
  display: "swap",
});

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-syncopate",
  display: "swap",
});

const virtualFont = localFont({
  src: "../public/fonts/Virtual.otf",
  variable: "--font-virtual",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Develcode — Soluções Tecnológicas Inteligentes",
  description: "Landing page da Develcode. Oferecemos soluções robustas, escaláveis e de alta performance para o seu negócio.",
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${encodeSans.variable} ${openSans.variable} ${virtualFont.variable} ${syncopate.variable}`}
    >
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
