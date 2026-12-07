import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange99 Terms and Conditions Overview",
  description:
    "Check the Terms and Conditions of the Playinexchange99 and get to know more about the service guidelines, account rules, and other essential information.",
  keywords: [
    "terms and conditions",
    "user agreement",
    "platform rules",
    "service terms",
    "legal information",
    "usage guidelines",
  ],
};

export default function TermsPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="tnc" />
    </DesktopShell>
  );
}
