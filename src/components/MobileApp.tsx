"use client";

import React, { useRef, useState } from "react";
import { AppTab } from "@/data/siteData";
import MobileHeader from "./MobileHeader";
import HomeView from "./HomeView";
import SportsExchView from "./SportsExchView";
import CasinoSlotsView from "./CasinoSlotsView";
import LegalPageView, { LegalSlug } from "./LegalPageView";
import MobileFooter from "./MobileFooter";
import BottomNav from "./BottomNav";

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [subTitle, setSubTitle] = useState<string | undefined>(undefined);
  const [legalSlug, setLegalSlug] = useState<LegalSlug | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (tab: AppTab, title?: string) => {
    setLegalSlug(null);
    setActiveTab(tab);
    setSubTitle(title);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenLegal = (slug: LegalSlug) => {
    setLegalSlug(slug);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-app relative flex h-full w-full flex-col overflow-hidden bg-[#f0ece1]">
      <MobileHeader onNavigate={(tab) => handleNavigate(tab)} />

      <div
        ref={scrollRef}
        className="mobile-scroll flex-1 overflow-y-auto overflow-x-hidden"
      >
        {legalSlug ? (
          <LegalPageView slug={legalSlug} onBack={() => setLegalSlug(null)} />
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

        <MobileFooter onOpenLegal={handleOpenLegal} />
      </div>

      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
      />
    </div>
  );
}
