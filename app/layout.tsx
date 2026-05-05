import type { Metadata } from "next";
import { Inter, Work_Sans, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header/site-header";
import { SiteFooter } from "@/components/layout/site-footer/site-footer";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MCC Deveolper — Building the Future of Islamabad",
    template: "%s | MCC Deveolper",
  },
  description:
    "MCC Deveolper delivers structural engineering, building construction, and asphalt paving across Islamabad with precision, durability, and uncompromising quality.",
  metadataBase: new URL("https://mccdeveolper.com"),
  openGraph: {
    title: "MCC Deveolper — Building the Future of Islamabad",
    description:
      "Structural engineering, building construction, and asphalt paving in Islamabad.",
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
    <html
      lang="en"
      className={`${inter.variable} ${workSans.variable} ${bebasNeue.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
