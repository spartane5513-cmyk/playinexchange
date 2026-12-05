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
  maximumScale: 1,
  userScalable: false,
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
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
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
