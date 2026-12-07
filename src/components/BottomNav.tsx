"use client";

import React, { useState } from "react";
import { ASSETS, AppTab, WHATSAPP_URL } from "@/data/siteData";

const INPLAY_MENU_ITEMS: {
  label: string;
  icon: string;
  tab: AppTab;
}[] = [
  {
    label: "Exchange - InPlay",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/exchange.svg",
    tab: "exch",
  },
  {
    label: "Sportsbook - InPlay",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/sports-inplay.svg",
    tab: "in-play",
  },
  {
    label: "MultiMarket",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/multimarket.svg",
    tab: "sports",
  },
  {
    label: "Live-Casino",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/live-casino.svg",
    tab: "casino",
  },
  {
    label: "Slots",
    icon: "https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/777.svg",
    tab: "slots",
  },
];

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenAccount: () => void;
}

export default function BottomNav({
  activeTab,
  onSelectTab,
  onOpenAccount,
}: BottomNavProps) {
  const [inPlayMenuOpen, setInPlayMenuOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    icon: string;
    isArch: boolean;
    isActive: boolean;
    onClick: () => void;
  }[] = [
    {
      id: "exch",
      label: "Exch",
      icon: ASSETS.navIcons.exch,
      isArch: true,
      isActive: activeTab === "exch",
      onClick: () => {
        setInPlayMenuOpen(false);
        onSelectTab("exch");
      },
    },
    {
      id: "sports",
      label: "Sports",
      icon: ASSETS.navIcons.sports,
      isArch: false,
      isActive: activeTab === "sports",
      onClick: () => {
        setInPlayMenuOpen(false);
        onSelectTab("sports");
      },
    },
    {
      id: "home",
      label: "Home",
      icon: ASSETS.navIcons.home,
      isArch: true,
      isActive:
        activeTab === "home" || activeTab === "casino" || activeTab === "slots",
      onClick: () => {
        setInPlayMenuOpen(false);
        onSelectTab("home");
      },
    },
    {
      id: "in-play",
      label: "In-Play",
      icon: ASSETS.navIcons.inPlay,
      isArch: false,
      isActive: activeTab === "in-play" || inPlayMenuOpen,
      onClick: () => setInPlayMenuOpen((prev) => !prev),
    },
    {
      id: "account",
      label: "Account",
      icon: ASSETS.navIcons.account,
      isArch: true,
      isActive: false,
      onClick: () => {
        setInPlayMenuOpen(false);
        onOpenAccount();
      },
    },
  ];

  return (
    <>
      {/* White 5-Row In-Play Quick Menu (Exact match to live site) */}
      {inPlayMenuOpen && (
        <div
          className="absolute inset-0 z-30 flex items-end justify-center bg-black/55 pb-[80px]"
          onClick={() => setInPlayMenuOpen(false)}
        >
          <div
            className="mx-4 w-full overflow-hidden rounded-[12px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="divide-y divide-neutral-200">
              {INPLAY_MENU_ITEMS.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setInPlayMenuOpen(false);
                      onSelectTab(item.tab);
                    }}
                    className="flex w-full cursor-pointer items-center gap-5 px-6 py-4 text-left text-[16px] font-medium text-[#1e1e1e] transition-colors hover:bg-neutral-100"
                  >
                    <img
                      src={item.icon}
                      alt={item.label}
                      className="h-7 w-7 shrink-0 object-contain"
                    />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Floating Green WhatsApp CTA Button (full-width) */}
      {!inPlayMenuOpen && (
        <div className="pointer-events-none absolute bottom-[80px] left-3 right-3 z-40">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto flex w-full items-center justify-center gap-3 rounded-full bg-[#1fd159] px-6 py-3.5 text-[16px] font-bold text-white shadow-[0_6px_22px_rgba(0,0,0,0.45)] transition-transform hover:scale-[1.01] hover:bg-[#19ba4e] active:scale-95"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 shrink-0 fill-white"
              aria-hidden="true"
            >
              <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.64 1.773 6.667L2.667 29.333l6.84-1.747A13.28 13.28 0 0016.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm7.76 18.88c-.32.907-1.853 1.733-2.573 1.84-.667.107-1.507.147-2.427-.147-.56-.173-1.28-.413-2.2-.813-3.867-1.667-6.387-5.56-6.587-5.813-.187-.253-1.573-2.093-1.573-3.987 0-1.893.987-2.827 1.347-3.213.347-.387.76-.48 1.013-.48.253 0 .507.013.733.027.24.013.547-.093.853.653.32.76 1.08 2.64 1.173 2.827.093.187.16.413.027.667-.12.253-.187.413-.373.627-.187.213-.387.48-.56.64-.187.187-.373.387-.16.76.213.373.947 1.56 2.027 2.52 1.4 1.24 2.573 1.627 2.947 1.813.373.187.587.16.8-.093.213-.253.92-1.067 1.16-1.44.24-.373.493-.307.827-.187.333.12 2.133 1.013 2.507 1.2.373.187.613.28.707.44.093.16.093.92-.227 1.827z" />
            </svg>
            <span>Get Playinexchange ID Now</span>
          </a>
        </div>
      )}

      {/* Floating Support Chat Button with Santa Hat -> WhatsApp */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Customer Support WhatsApp"
        className={`absolute right-3.5 z-40 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#137dc5] text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 active:scale-95 ${
          inPlayMenuOpen ? "bottom-[60px]" : "bottom-[140px]"
        }`}
      >
        <svg
          viewBox="0 0 36 24"
          className="pointer-events-none absolute -right-2 -top-3 h-6 w-8 rotate-12"
        >
          <path d="M4,18 Q16,2 30,10 Q22,18 4,18 Z" fill="#d9141e" />
          <rect x="2" y="16" width="22" height="5" rx="2.5" fill="#ffffff" />
          <circle cx="30" cy="11" r="3.2" fill="#ffffff" />
        </svg>
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-3 11H7v-2h10v2zm0-3H7V8h10v2z" />
        </svg>
      </a>

      {/* Bottom Curved Navigation Bar (Exact 3-Arch Christmas Theme) */}
      <nav className="sticky bottom-0 z-30 w-full shrink-0 bg-[#1e323f] shadow-[0_-4px_16px_rgba(0,0,0,0.35)]">
        <ul className="relative grid h-[72px] grid-cols-5 items-end">
          {navItems.map((item) => {
            const isCloseMode = item.id === "in-play" && inPlayMenuOpen;
            return (
              <li key={item.id} className="relative h-full">
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-0.5 pb-1.5 pt-1 text-[13px] font-medium text-white transition-all hover:brightness-110 ${
                    item.isArch
                      ? "rounded-t-[38px]"
                      : "rounded-b-[38px] bg-[#1e323f]"
                  }`}
                  style={
                    item.isArch
                      ? {
                          background:
                            "linear-gradient(-180deg, rgb(50, 97, 127) 20%, rgb(31, 66, 88) 91%)",
                        }
                      : undefined
                  }
                >
                  {isCloseMode ? (
                    <img
                      src="https://d1gvwx1uptx1i3.cloudfront.net/pi/christmas_event/v1/footer/bk/close.svg"
                      alt="Close"
                      className="h-[22px] w-[22px] object-contain"
                    />
                  ) : (
                    <>
                      <img
                        src={item.icon}
                        alt=""
                        width={25}
                        height={25}
                        className="h-[25px] w-[25px] object-contain drop-shadow"
                      />
                      <span
                        className={`leading-tight tracking-tight drop-shadow-sm ${
                          item.isActive
                            ? "font-bold text-[#ffb80c]"
                            : "text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                    </>
                  )}
                </button>
              </li>
            );
          })}

          {/* Subtle Bottom Snow & Pine Edge */}
          <svg
            viewBox="0 0 550 12"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-[7px] w-full opacity-85"
          >
            <path
              d="M0,7 Q45,1 95,7 T195,5 T295,8 T400,4 T500,7 T550,5 L550,12 L0,12 Z"
              fill="#e9f3ff"
            />
          </svg>
        </ul>
      </nav>
    </>
  );
}
