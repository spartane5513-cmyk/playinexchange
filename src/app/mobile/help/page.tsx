import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange99 Help Center and User Support Hub",
  description:
    "Search and find answers, guides, account help, email addresses, login issue and support options in the Playinexchange99 Help Center easily and quickly.",
  keywords: [
    "customer support",
    "help center",
    "FAQs",
    "account assistance",
    "user support",
    "contact support",
  ],
};

export default function HelpCenterPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="au" />
    </DesktopShell>
  );
}

