import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Mobile Slot Games Using Playinexchange Entertainment",
  description:
    "Get quality performance and great experience from Playinexchange99, which provides mobile slots games and easy access anywhere.",
  keywords: [
    "slot games",
    "spinning reels",
    "jackpot games",
    "online entertainment",
    "themed slots",
    "instant play games",
  ],
};

export default function SlotsPage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="slots" />
    </DesktopShell>
  );
}

