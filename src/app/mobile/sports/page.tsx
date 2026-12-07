import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "playinexchange99 Live Match Updates and Insights",
  description:
    "Follow live scores and get all the insight, schedules, and score details with the easy-to-use Playinexchange99 mobile app at any time anywhere.",
  keywords: [
    "sports platform",
    "live matches",
    "sports insights",
    "event coverage",
    "mobile sports",
    "sports exchange",
  ],
};

export default function MobileSportsPage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="exch" />
    </DesktopShell>
  );
}

