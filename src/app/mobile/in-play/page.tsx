import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "In-Play Sports News and Live Sports at Playinexchange",
  description:
    "Monitor your match progress and get instant insights via responsive coverage and in-play sports information on Playinexchange99 mobile.",
  keywords: [
    "live action",
    "real-time updates",
    "ongoing events",
    "mobile gaming",
    "interactive play",
    "live experiences",
  ],
};

export default function MobileInPlayPage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="in-play" />
    </DesktopShell>
  );
}

