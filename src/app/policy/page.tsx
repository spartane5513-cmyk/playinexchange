import DesktopShell from "@/components/DesktopShell";
import MobileApp from "@/components/MobileApp";

export default function PolicyPage() {
  return (
    <DesktopShell>
      <MobileApp legalSlug="policy" />
    </DesktopShell>
  );
}

