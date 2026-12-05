"use client";

import React, { useRef, useState } from "react";
import { AppTab } from "@/data/siteData";
import MobileHeader from "./MobileHeader";
import HomeView from "./HomeView";
import SportsExchView from "./SportsExchView";
import CasinoSlotsView from "./CasinoSlotsView";
import MobileFooter from "./MobileFooter";
import BottomNav from "./BottomNav";
import AuthModals from "./AuthModals";

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [subTitle, setSubTitle] = useState<string | undefined>(undefined);
  const [authModal, setAuthModal] = useState<"login" | "signup" | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (tab: AppTab, title?: string) => {
    setActiveTab(tab);
    setSubTitle(title);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="font-app relative flex h-full w-full flex-col overflow-hidden bg-[#f0ece1]">
      {/* Sticky Top Header + News Ticker */}
      <MobileHeader
        onOpenSignUp={() => setAuthModal("signup")}
        onOpenLogin={() => setAuthModal("login")}
        onNavigate={(tab) => handleNavigate(tab)}
      />

      {/* Scrollable Main Body + Footer */}
      <div
        ref={scrollRef}
        className="mobile-scroll flex-1 overflow-y-auto overflow-x-hidden"
      >
        {activeTab === "home" && <HomeView onNavigate={handleNavigate} />}

        {(activeTab === "exch" ||
          activeTab === "sports" ||
          activeTab === "in-play") && (
            <SportsExchView
              mode={activeTab}
              onOpenLogin={() => setAuthModal("login")}
              onNavigate={(tab) => handleNavigate(tab)}
            />
          )}

        {(activeTab === "casino" || activeTab === "slots") && (
          <CasinoSlotsView
            mode={activeTab}
            highlightTitle={subTitle}
            onOpenLogin={() => setAuthModal("login")}
          />
        )}

        <MobileFooter />
      </div>

      {/* Sticky Curved Bottom Nav + Floating Support Chat */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        onOpenAccount={() => setAuthModal("login")}
      />

      {/* Login / Sign Up Fullscreen App Modal */}
      <AuthModals
        mode={authModal}
        onClose={() => setAuthModal(null)}
        onSwitchMode={(m) => setAuthModal(m)}
      />
    </div>
  );
}

