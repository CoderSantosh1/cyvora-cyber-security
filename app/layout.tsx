import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import data from "@/data/data.json";
import Footer from "@/components/common/Footer/Footer";
import Reveal from "@/components/ui/Reveal";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });

const metadataData = data.common.Metadata;
const footerData = data.common.Footer.variants.CyvoraFooter1;

export const metadata: Metadata = {
  title: { default: metadataData.title, template: metadataData.titleTemplate },
  description: metadataData.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={metadataData.language} className={`${inter.variable} ${manrope.variable} antialiased`}>
      <body className="min-h-screen overflow-x-hidden bg-ink font-sans text-white">
        <Reveal />
        {children}
        <Footer data={footerData} />
      </body>
    </html>
  );
}
