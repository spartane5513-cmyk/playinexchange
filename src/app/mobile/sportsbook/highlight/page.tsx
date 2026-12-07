import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Sports Highlights and Reviews from Playinexchange News",
  description:
    "Catch up with all those great events and moments with the help of sport highlights and match recaps from Playinexchange99.",
  keywords: [
    "featured events",
    "top matches",
    "sports highlights",
    "trending games",
    "live action",
    "event coverage",
  ],
};

export default function SportsbookHighlightPage() {
  return (
    <DesktopShell>
      <MobileApp initialTab="sports" />
    </DesktopShell>
  );
}

