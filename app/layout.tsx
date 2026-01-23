import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evelyn Julia Bodywork | Structural Integration & Bodywork",
  description:
    "Feel better in your body. Evelyn Julia offers Structural Integration, bodywork, and myofascial massage in Half Moon Bay, California. Move. Align. Be.",
  keywords: [
    "structural integration",
    "bodywork",
    "myofascial massage",
    "Half Moon Bay",
    "El Granada",
    "fascia",
    "Hellerwork",
    "therapeutic massage",
  ],
  authors: [{ name: "Evelyn Julia" }],
  openGraph: {
    title: "Evelyn Julia Bodywork | Structural Integration & Bodywork",
    description:
      "Feel better in your body. Structural Integration, bodywork, and myofascial massage in Half Moon Bay, California.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${lato.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
