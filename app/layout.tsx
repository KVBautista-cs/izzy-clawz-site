import type { Metadata } from "next";
import { Geist, Geist_Mono, Allura, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const allura = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata = {
  title: "Izzy’s Clawz | Nail Artist in Bartlett, TN",
  description:
    "Custom Gel-X and acrylic nail sets in Bartlett, TN. Book with Izzy’s Clawz for luxury nail designs, freestyle sets, and photo recreations.",
  openGraph: {
    title: "Izzy’s Clawz",
    description: "Luxury nail sets in Bartlett, Tennessee.",
    url: "https://www.izzysclawz.com",
    siteName: "Izzy’s Clawz",
    images: [
      {
        url: "/gallery/gallery1.jpg",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${allura.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}


