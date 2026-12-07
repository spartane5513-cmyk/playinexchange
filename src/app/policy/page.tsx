import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "Playinexchange99 Privacy Policy and Information",
  description:
    "Check out the Privacy Policy of Playinexchange99 and get to know more about the information security, account safety, and transparency policies.",
  keywords: [
    "privacy policy",
    "data security",
    "information protection",
    "user privacy",
    "secure platform",
    "transparency",
  ],
};

export default function PolicyPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="policy" />
    </DesktopShell>
  );
}
