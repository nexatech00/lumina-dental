import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lumina Dental — Premium Cosmetic & Family Dentistry",
  description: "Luxury cosmetic and family dental care. Advanced technology, certified dentists, pain-free treatments. Book your perfect smile today.",
  authors: [{ name: "Lumina Dental" }],
  openGraph: {
    title: "Lumina Dental — Your Perfect Smile Starts Here",
    description: "Advanced cosmetic & family dentistry with comfortable, modern care.",
    type: "website",
  },
  twitter: {
    card: "summary",
    site: "@Lovable",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
