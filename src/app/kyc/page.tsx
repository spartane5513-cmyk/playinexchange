import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export default function KycPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="kyc" />
    </DesktopShell>
  );
}

