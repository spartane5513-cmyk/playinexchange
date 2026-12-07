"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AppTab } from "@/data/siteData";
import MobileHeader from "./MobileHeader";
import HomeView from "./HomeView";
import SportsExchView from "./SportsExchView";
import CasinoSlotsView from "./CasinoSlotsView";
import LegalPageView, { LegalSlug } from "./LegalPageView";
import MobileFooter from "./MobileFooter";
import BottomNav from "./BottomNav";
import AuthModals, { AuthModalMode } from "./AuthModals";

interface MobileAppProps {
  legalSlug?: LegalSlug;
  initialTab?: AppTab;
}

export default function MobileApp({
  legalSlug,
  initialTab = "home",
}: MobileAppProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AppTab>(initialTab);
  const [subTitle, setSubTitle] = useState<string | undefined>(undefined);
  const [authModal, setAuthModal] = useState<AuthModalMode>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (tab: AppTab, title?: string) => {
    if (legalSlug) {
      router.push("/");
      return;
    }
    setActiveTab(tab);
    setSubTitle(title);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-app relative flex h-full w-full flex-col overflow-hidden bg-[#f0ece1]">
      <MobileHeader
        onNavigate={(tab) => handleNavigate(tab)}
        onOpenSignUp={() => setAuthModal("signup")}
        onOpenLogin={() => setAuthModal("login")}
      />

      <main
        ref={scrollRef}
        className="mobile-scroll flex-1 overflow-y-auto overflow-x-hidden"
      >
        {legalSlug ? (
          <LegalPageView slug={legalSlug} onBack={() => router.push("/")} />
        ) : (
          <>
            {activeTab === "home" && <HomeView onNavigate={handleNavigate} />}

            {(activeTab === "exch" ||
              activeTab === "sports" ||
              activeTab === "in-play") && (
              <SportsExchView
                mode={activeTab}
                onNavigate={(tab) => handleNavigate(tab)}
              />
            )}

            {(activeTab === "casino" || activeTab === "slots") && (
              <CasinoSlotsView mode={activeTab} highlightTitle={subTitle} />
            )}
          </>
        )}

        <MobileFooter />
      </main>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        onOpenAccount={() => setAuthModal("login")}
      />

      <AuthModals
        mode={authModal}
        onClose={() => setAuthModal(null)}
        onSwitchMode={(m) => setAuthModal(m)}
      />
    </div>
  );
}
