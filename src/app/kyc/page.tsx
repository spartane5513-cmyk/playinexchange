import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "KYC Verification Service from Playinexchange Account Services",
  description:
    "Get all the necessary help with documents for your KYC verification on the Playinexchange99 platform.",
  keywords: [
    "identity verification",
    "account security",
    "user authentication",
    "secure access",
    "profile verification",
    "compliance",
  ],
};

export default function KycPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="kyc" />
    </DesktopShell>
  );
}
