import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange Responsible Play Guide at Safety Hub",
  description:
    "Find out more about account settings and safe gambling tips with Playinexchange99 platform.",
  keywords: [
    "responsible gaming",
    "player awareness",
    "safe entertainment",
    "user protection",
    "healthy play",
    "support resources",
  ],
};

export default function ResponsibleGamingPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="rg" />
    </DesktopShell>
  );
}
