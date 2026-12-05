"use client";

import React from "react";
import { HOME_CARDS } from "@/data/siteData";

interface CasinoSlotsViewProps {
  mode: "casino" | "slots";
  highlightTitle?: string;
  onOpenLogin: () => void;
}

export default function CasinoSlotsView({
  mode,
  highlightTitle,
  onOpenLogin,
}: CasinoSlotsViewProps) {
  const cards = HOME_CARDS.filter((c) => c.targetTab === mode);

  return (
    <div className="w-full bg-[#f0ece1] px-2.5 py-3">
      <div className="mb-3 flex items-center justify-between rounded bg-[#223542] px-3 py-2 text-white">
        <span className="text-[15px] font-bold">
          {highlightTitle ||
            (mode === "casino" ? "Live Casino Studios" : "Slots & Crash Games")}
        </span>
        <span className="rounded bg-[#ffb80c] px-2 py-0.5 text-[11px] font-bold text-black">
          {cards.length} Providers
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={onOpenLogin}
            className="candy-border group relative aspect-[1080/840] cursor-pointer overflow-hidden bg-[#1a1a1a] text-left"
          >
            <img
              src={card.img}
              alt={card.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="entrance-title absolute bottom-0 left-0 right-0 flex h-[34px] items-center justify-between">
              <span className="truncate pl-2.5 pr-1 text-[15px] font-bold text-white">
                {card.title}
              </span>
              <span className="play-now-btn flex h-full shrink-0 items-center text-[13px] font-bold text-black">
                Play Now
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

