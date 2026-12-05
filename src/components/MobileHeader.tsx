"use client";

import React from "react";
import { ASSETS, AppTab } from "@/data/siteData";

interface MobileHeaderProps {
  user: string | null;
  balance: number;
  onOpenSignUp: () => void;
  onOpenLogin: () => void;
  onOpenAccount: () => void;
  onNavigate: (tab: AppTab) => void;
}

export default function MobileHeader({
  user,
  balance,
  onOpenSignUp,
  onOpenLogin,
  onOpenAccount,
  onNavigate,
}: MobileHeaderProps) {
  return (
    <div className="sticky top-0 z-30 w-full shrink-0 select-none">
      {/* Main Christmas Header */}
      <header
        className="relative flex h-[76px] items-center justify-between overflow-hidden px-3"
        style={{
          backgroundImage:
            "linear-gradient(-180deg, rgb(65, 65, 65) 0%, rgb(0, 0, 0) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <span className="absolute left-[22%] top-2 text-[10px] text-white">
            ❄
          </span>
          <span className="absolute left-[48%] top-3 text-[8px] text-white">
            ✦
          </span>
          <span className="absolute left-[72%] top-1.5 text-[10px] text-white">
            ❄
          </span>
        </div>

        {/* Logo */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="relative z-10 flex cursor-pointer items-center"
        >
          <img
            src={ASSETS.logo}
            alt="Playinexchange Official Logo"
            className="h-[58px] w-auto object-contain"
          />
        </button>

        {/* Auth Buttons OR Logged-in Balance */}
        {!user ? (
          <div className="relative z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSignUp}
              className="cursor-pointer transition-transform active:scale-95"
              aria-label="Sign Up"
            >
              <img
                src={ASSETS.signUpBtn}
                alt="Sign Up"
                className="h-[46px] w-auto object-contain"
              />
            </button>
            <button
              type="button"
              onClick={onOpenLogin}
              className="cursor-pointer transition-transform active:scale-95"
              aria-label="Login"
            >
              <img
                src={ASSETS.loginBtn}
                alt="Login"
                className="h-[46px] w-auto object-contain"
              />
            </button>
          </div>
        ) : (
          <div className="relative z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAccount}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-[#ffb80c]/60 bg-black/75 px-3 py-1.5 text-left text-white"
            >
              <div>
                <div className="text-[10px] font-medium text-[#ffb80c]">
                  {user}
                </div>
                <div className="text-[13px] font-bold">
                  ₹ {balance.toLocaleString("en-IN")}
                </div>
              </div>
              <span className="rounded bg-[#ffb80c] px-2 py-0.5 text-[11px] font-bold text-black">
                Wallet
              </span>
            </button>
          </div>
        )}

        {/* Bottom Snow Drift Overlay */}
        <svg
          viewBox="0 0 550 18"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-[12px] w-full"
        >
          <path
            d="M0,10 Q50,2 110,11 T220,9 T340,12 T450,7 T550,11 L550,18 L0,18 Z"
            fill="#ffffff"
            opacity="0.95"
          />
        </svg>
      </header>

      {/* News Ticker Bar */}
      <div className="flex h-[32px] w-full items-center overflow-hidden bg-[#1e313e] text-white">
        <div
          className="relative z-10 flex h-full shrink-0 items-center gap-1.5 bg-[#253a48] pl-2.5 pr-5 text-[13px] font-semibold text-white"
          style={{
            clipPath: "polygon(0 0, 88% 0, 100% 50%, 88% 100%, 0 100%)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-white/90"
            aria-hidden="true"
          >
            <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm-1-9c0-.55.45-1 1-1s1 .45 1 1v6c0 .55-.45 1-1 1s-1-.45-1-1V5zm6 6c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
          </svg>
          <span>News</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap text-[13.5px] font-semibold text-[#6ac2ff]">
            <span className="mr-12">
              <span className="mr-1.5 text-white/80">21 Dec 2024</span>
              Playinexch.com is now officially Playinmatch.com ! Login into
              Playinexch247 / Playinmatch.com
            </span>
            <span className="mr-12">
              <span className="mr-1.5 text-white/80">01 Sep 2021</span>
              Experience superfast withdrawals &amp; the best support now !
            </span>
            <span className="mr-12">
              <span className="mr-1.5 text-white/80">21 Dec 2024</span>
              Playinexch.com is now officially Playinmatch.com ! Login into
              Playinexch247 / Playinmatch.com
            </span>
            <span className="mr-12">
              <span className="mr-1.5 text-white/80">01 Sep 2021</span>
              Experience superfast withdrawals &amp; the best support now !
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
