import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Playinexchange99 Official Platform for Live Updates",
  description:
    "Playinexchange brings digital entertainment and live event options into one online service.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${rubik.variable} ${jakarta.variable} h-full`}>
      <body className="min-h-full antialiased selection:bg-[#ffb80c] selection:text-black">
        {children}
      </body>
    </html>
  );
}
