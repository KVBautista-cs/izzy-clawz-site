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
    "Custom Gel-X, acrylic, freestyle and luxury nail sets in Bartlett, TN.",
  openGraph: {
    title: "Izzy’s Clawz",
    description: "Luxury nail sets in Bartlett, TN",
    url: "https://your-domain.com",
    siteName: "Izzy’s Clawz",
    images: [
      {
        url: "/gallery/gallery1.jpg",
        width: 800,
        height: 600,
      },
    ],
    locale: "en_US",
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


