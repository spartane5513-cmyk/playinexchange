"use client";

import React, { useRef, useState } from "react";
import { AppTab } from "@/data/siteData";
import MobileHeader from "./MobileHeader";
import HomeView from "./HomeView";
import SportsExchView from "./SportsExchView";
import CasinoSlotsView from "./CasinoSlotsView";
import MobileFooter from "./MobileFooter";
import BottomNav from "./BottomNav";
import AuthModals, { AuthModalMode } from "./AuthModals";

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [subTitle, setSubTitle] = useState<string | undefined>(undefined);
  const [authModal, setAuthModal] = useState<AuthModalMode>(null);
  const [user, setUser] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(10000);
  const [accountOpen, setAccountOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (tab: AppTab, title?: string) => {
    setActiveTab(tab);
    setSubTitle(title);
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAccountClick = () => {
    if (!user) {
      setAuthModal("login");
    } else {
      setAccountOpen(true);
    }
  };

  return (
    <div className="font-app relative flex h-full w-full flex-col overflow-hidden bg-[#f0ece1]">
      {/* Sticky Top Header + News Ticker */}
      <MobileHeader
        user={user}
        balance={balance}
        onOpenSignUp={() => setAuthModal("signup")}
        onOpenLogin={() => setAuthModal("login")}
        onOpenAccount={handleAccountClick}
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
            user={user}
            onOpenLogin={() => setAuthModal("login")}
            onPlaceBet={(amt) => setBalance((b) => Math.max(0, b - amt))}
            onNavigate={(tab) => handleNavigate(tab)}
          />
        )}

        {(activeTab === "casino" || activeTab === "slots") && (
          <CasinoSlotsView
            mode={activeTab}
            highlightTitle={subTitle}
            onOpenLogin={() =>
              user ? setAccountOpen(true) : setAuthModal("login")
            }
          />
        )}

        <MobileFooter />
      </div>

      {/* Sticky Curved Bottom Nav + Floating Support Chat + In-Play Quick Drawer */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => handleNavigate(tab)}
        onOpenAccount={handleAccountClick}
      />

      {/* Login / Sign Up / OTP / Forgot Fullscreen Modal */}
      <AuthModals
        mode={authModal}
        onClose={() => setAuthModal(null)}
        onSwitchMode={(m) => setAuthModal(m)}
        onAuthSuccess={(name) => setUser(name)}
      />

      {/* Logged-in Account Drawer */}
      {accountOpen && user && (
        <div
          className="absolute inset-0 z-40 flex items-end justify-center bg-black/60 p-3"
          onClick={() => setAccountOpen(false)}
        >
          <div
            className="w-full rounded-2xl border border-[#ffb80c]/50 bg-[#1e323f] p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5">
              <div>
                <div className="text-xs text-[#ffb80c]">Signed in as</div>
                <div className="text-base font-bold">{user}</div>
              </div>
              <button
                type="button"
                onClick={() => setAccountOpen(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm"
              >
                ✕
              </button>
            </div>
            <div className="mb-4 flex items-center justify-between rounded-xl bg-black/35 px-4 py-3">
              <span className="text-xs text-white/75">Available Balance</span>
              <span className="text-lg font-bold text-[#ffb80c]">
                ₹ {balance.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setBalance((b) => b + 1000)}
                className="cursor-pointer rounded-lg bg-[#0f9d58] py-2.5 text-white"
              >
                + Demo Deposit ₹1,000
              </button>
              <button
                type="button"
                onClick={() => {
                  setUser(null);
                  setAccountOpen(false);
                }}
                className="cursor-pointer rounded-lg bg-[#d9141e] py-2.5 text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
