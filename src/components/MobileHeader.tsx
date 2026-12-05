"use client";

import React from "react";
import { ASSETS, AppTab } from "@/data/siteData";

interface MobileHeaderProps {
  onNavigate: (tab: AppTab) => void;
  onOpenSignUp: () => void;
  onOpenLogin: () => void;
}

export default function MobileHeader({
  onNavigate,
  onOpenSignUp,
  onOpenLogin,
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
        {/* Animated Falling Snowflakes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="animate-snowfall-1 absolute left-[18%] top-0 text-[10px] text-white/80">
            ❄
          </span>
          <span className="animate-snowfall-2 absolute left-[38%] top-0 text-[8px] text-white/75">
            ✦
          </span>
          <span className="animate-snowfall-3 absolute left-[52%] top-0 text-[11px] text-white/80">
            ❄
          </span>
          <span className="animate-snowfall-1 absolute left-[78%] top-0 text-[9px] text-white/75">
            ❄
          </span>
        </div>

        {/* Logo -> Internal Home */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="relative z-10 flex cursor-pointer items-center"
        >
          <img
            src={ASSETS.logo}
            alt="Playinexchange Official Logo"
            width={120}
            height={58}
            className="h-[58px] w-auto object-contain"
          />
        </button>

        {/* Animated Snowman sitting on snow bank left of SIGN UP */}
        <div className="animate-snowman pointer-events-none relative z-20 ml-auto mr-1 mt-3 hidden sm:block">
          <svg viewBox="0 0 44 52" className="h-[46px] w-[38px] drop-shadow" aria-hidden="true">
            {/* Arms */}
            <path
              d="M11 29 L3 23 M11 29 L5 21 M33 29 L41 23 M33 29 L39 21"
              stroke="#6b3e1b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Bottom & Top Snowballs */}
            <circle cx="22" cy="39" r="10.5" fill="#f7fbff" stroke="#d9e6f2" />
            <circle cx="22" cy="24" r="8" fill="#ffffff" stroke="#d9e6f2" />
            {/* Buttons */}
            <circle cx="22" cy="36" r="1.2" fill="#222" />
            <circle cx="22" cy="40" r="1.2" fill="#222" />
            <circle cx="22" cy="44" r="1.2" fill="#222" />
            {/* Eyes & Carrot Nose */}
            <circle cx="19.5" cy="22.5" r="1" fill="#111" />
            <circle cx="24.5" cy="22.5" r="1" fill="#111" />
            <polygon points="22,23.5 26,24.5 22,25.5" fill="#f97316" />
            {/* Smile */}
            <path
              d="M19.5 26.5 Q22 28.5 24.5 26.5"
              fill="none"
              stroke="#333"
              strokeWidth="1"
              strokeLinecap="round"
            />
            {/* Red Scarf */}
            <rect x="14.5" y="29.5" width="15" height="3.8" rx="1.8" fill="#d9141e" />
            <rect x="23" y="31" width="3.5" height="8" rx="1.2" fill="#b91c1c" />
            {/* Santa Hat */}
            <path d="M15 18 Q22 6 29 18 Z" fill="#d9141e" />
            <rect x="14" y="16.5" width="16" height="3.5" rx="1.7" fill="#ffffff" />
            <circle cx="29" cy="18" r="2.2" fill="#ffffff" />
          </svg>
        </div>

        {/* Sign Up & Login SVG Buttons -> Open Auth Modal */}
        <div className="relative z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSignUp}
            className="cursor-pointer transition-transform hover:brightness-105 active:scale-95"
            aria-label="Sign Up"
          >
            <img
              src={ASSETS.signUpBtn}
              alt="Sign Up"
              width={110}
              height={46}
              className="h-[46px] w-auto object-contain"
            />
          </button>
          <button
            type="button"
            onClick={onOpenLogin}
            className="cursor-pointer transition-transform hover:brightness-105 active:scale-95"
            aria-label="Login"
          >
            <img
              src={ASSETS.loginBtn}
              alt="Login"
              width={110}
              height={46}
              className="h-[46px] w-auto object-contain"
            />
          </button>
        </div>

        {/* Bottom Snow Drift Overlay */}
        <svg
          viewBox="0 0 550 18"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 z-10 h-[12px] w-full"
        >
          <path
            d="M0,10 Q50,2 110,11 T220,9 T340,12 T450,7 T550,11 L550,18 L0,18 Z"
            fill="#ffffff"
            opacity="0.96"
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
