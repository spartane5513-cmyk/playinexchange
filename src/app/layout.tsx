import type { Metadata, Viewport } from "next";
import { Rubik, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0088FF",
};

export const metadata: Metadata = {
  title: "Playinexchange99 Official Platform for Live Updates",
  description:
    "Explore Playinexchange99 for live scores, reliable features, easy navigation, quick access, responsive design, and a smooth digital experience anytime",
  keywords: [
    "Playinexchange",
    "Playinexchange99",
    "online gaming platform",
    "live sports",
    "digital entertainment",
    "interactive gaming",
    "sports exchange",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", type: "image/x-icon" },
      {
        url: "https://d1gvwx1uptx1i3.cloudfront.net/pi/pd262026/images/favicon.ico",
        type: "image/x-icon",
      },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: "/favicon.ico?v=3",
  },
  other: {
    "msapplication-TileColor": "#0684F2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rubik.variable} ${jakarta.variable} h-full`}>
      <head>
        <link
          rel="preconnect"
          href="https://d1gvwx1uptx1i3.cloudfront.net"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://d2g8jl9s27zu.cloudfront.net"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://s3.ap-south-1.amazonaws.com" />
      </head>
      <body className="min-h-full antialiased selection:bg-[#ffb80c] selection:text-black">
        <h1 className="sr-only">
          Playinexchange99 – Your Trusted Platform for Sports &amp; Digital
          Entertainment
        </h1>
        {children}
      </body>
    </html>
  );
}
