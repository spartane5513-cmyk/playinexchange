import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange99 Mobile Platform for Easy Access",
  description:
    "Access Playinexchange99 on a mobile device for quick navigation, responsive pages, live scores, reliable access, and a smooth experience at any time.",
  keywords: [
    "Playinexchange",
    "Playinexchange99",
    "online gaming platform",
    "live sports",
    "digital entertainment",
    "interactive gaming",
    "sports exchange",
  ],
};

export default function MobileHomePage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="home" />
    </DesktopShell>
  );
}

