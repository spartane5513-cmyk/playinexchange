"use client";

import React, { useState } from "react";
import { ASSETS, AppTab } from "@/data/siteData";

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
  const [supportOpen, setSupportOpen] = useState(false);

  const navItems: {
    id: string;
    label: string;
    icon: string;
    isActive: boolean;
    onClick: () => void;
  }[] = [
      {
        id: "exch",
        label: "Exch",
        icon: ASSETS.navIcons.exch,
        isActive: activeTab === "exch",
        onClick: () => onSelectTab("exch"),
      },
      {
        id: "sports",
        label: "Sports",
        icon: ASSETS.navIcons.sports,
        isActive: activeTab === "sports",
        onClick: () => onSelectTab("sports"),
      },
      {
        id: "home",
        label: "Home",
        icon: ASSETS.navIcons.home,
        isActive:
          activeTab === "home" || activeTab === "casino" || activeTab === "slots",
        onClick: () => onSelectTab("home"),
      },
      {
        id: "in-play",
        label: "In-Play",
        icon: ASSETS.navIcons.inPlay,
        isActive: activeTab === "in-play",
        onClick: () => onSelectTab("in-play"),
      },
      {
        id: "account",
        label: "Account",
        icon: ASSETS.navIcons.account,
        isActive: false,
        onClick: onOpenAccount,
      },
    ];

  return (
    <>
      {/* Floating Support Chat Button with Santa Hat */}
      <button
        type="button"
        onClick={() => setSupportOpen(true)}
        aria-label="Customer Support Chat"
        className="absolute bottom-[82px] right-4 z-30 flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full bg-[#137dc5] text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)] transition-transform hover:scale-105 active:scale-95"
      >
        {/* Santa Hat */}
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
      </button>

      {/* Bottom Curved Navigation Bar */}
      <nav className="sticky bottom-0 z-30 w-full shrink-0 bg-[#1e323f] shadow-[0_-4px_16px_rgba(0,0,0,0.35)]">
        <ul className="grid h-[70px] grid-cols-5 items-end">
          {navItems.map((item) => {
            const isHomeCenter = item.id === "home";
            return (
              <li key={item.id} className="relative h-full">
                <button
                  type="button"
                  onClick={item.onClick}
                  className={`relative flex h-full w-full cursor-pointer flex-col items-center justify-center gap-0.5 pt-1 text-[13px] font-medium text-white transition-all ${item.isActive
                    ? "rounded-t-[34px] shadow-[0_-3px_12px_rgba(0,0,0,0.35)]"
                    : isHomeCenter
                      ? "rounded-t-[34px]"
                      : "bg-[#1e323f] hover:bg-[#253d4d]"
                    }`}
                  style={
                    item.isActive
                      ? {
                        background:
                          "linear-gradient(180deg, #ffffff 0%, #f5b700 22%, #1f4258 95%)",
                      }
                      : isHomeCenter
                        ? {
                          background:
                            "linear-gradient(-180deg, rgb(50, 97, 127) 20%, rgb(31, 66, 88) 91%)",
                        }
                        : undefined
                  }
                >
                  {/* Snow cap on active tab */}
                  {item.isActive && (
                    <span className="pointer-events-none absolute top-0 left-1/2 h-[6px] w-[72%] -translate-x-1/2 rounded-b-full bg-white/90" />
                  )}
                  <img
                    src={item.icon}
                    alt={item.label}
                    className="h-[25px] w-[25px] object-contain drop-shadow"
                  />
                  <span className="leading-tight tracking-tight drop-shadow-sm">
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Support Chat Quick Drawer */}
      {supportOpen && (
        <div
          className="absolute inset-0 z-50 flex items-end justify-center bg-black/60 p-3"
          onClick={() => setSupportOpen(false)}
        >
          <div
            className="w-full rounded-2xl border border-[#ffb80c]/50 bg-[#1e323f] p-5 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <h3 className="text-base font-bold">24/7 Live Support</h3>
              </div>
              <button
                type="button"
                onClick={() => setSupportOpen(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm hover:bg-white/20"
              >
                ✕
              </button>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-white/80">
              Need help with deposits, withdrawals, or account access? Reach our
              support desk anytime:
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-semibold">
              <a
                href="https://wa.me/918369207685"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#25D366] py-2.5 text-white"
              >
                WhatsApp Support
              </a>
              <a
                href="https://t.me/playinexchangegame"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg bg-[#229ED9] py-2.5 text-white"
              >
                Telegram Desk
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

