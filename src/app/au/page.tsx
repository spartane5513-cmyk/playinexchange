import type { Metadata } from "next";
import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export const metadata: Metadata = {
  title: "About Us - Playinexchange Platform Vision and Info",
  description:
    "Know more about our company and its features on the Playinexchange99 About Us page.",
  keywords: [
    "about Playinexchange99",
    "gaming platform",
    "digital entertainment",
    "trusted platform",
    "sports experience",
    "company profile",
  ],
};

export default function AboutUsPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="au" />
    </DesktopShell>
  );
}
