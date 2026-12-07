import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Platform Rules and Regulations Guide at Playinexchange",
  description:
    "Check out your user obligations and requirements by visiting platform rules and policies on the Playinexchange99 platform.",
  keywords: [
    "platform guidelines",
    "user policies",
    "fair usage",
    "community standards",
    "game rules",
    "regulations",
  ],
};

export default function RulesPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="rnr" />
    </DesktopShell>
  );
}
