import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange99 Digital Entertainment Experience",
  description:
    "Experience Playinexchange99 with fun digital features, intuitive navigation, responsive performance, quick updates, and reliable access always.",
  keywords: [
    "live games",
    "card games",
    "table games",
    "roulette experience",
    "blackjack games",
    "gaming entertainment",
  ],
};

export default function CasinoPage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="casino" />
    </DesktopShell>
  );
}

