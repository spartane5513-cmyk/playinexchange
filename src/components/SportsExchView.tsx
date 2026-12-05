"use client";

import React, { useState } from "react";
import { EXCHANGE_MATCHES, SPORTS_BANNERS, AppTab, MatchItem } from "@/data/siteData";

interface SportsExchViewProps {
  mode: "exch" | "sports" | "in-play";
  user: string | null;
  onOpenLogin: () => void;
  onPlaceBet: (amount: number) => void;
  onNavigate: (tab: AppTab) => void;
}

export default function SportsExchView({
  mode,
  user,
  onOpenLogin,
  onPlaceBet,
  onNavigate,
}: SportsExchViewProps) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [subMode, setSubMode] = useState<"exchange" | "sportsbook">(
    mode === "sports" ? "sportsbook" : "exchange"
  );
  const [sportFilter, setSportFilter] = useState<
    "all" | "cricket" | "soccer" | "tennis" | "horse"
  >("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMatch, setSelectedMatch] = useState<MatchItem | null>(null);
  const [betSide, setBetSide] = useState<"back" | "lay">("back");
  const [betOdds, setBetOdds] = useState<string>("1.80");
  const [stake, setStake] = useState<number>(500);
  const [betToast, setBetToast] = useState<string | null>(null);

  const filteredMatches = EXCHANGE_MATCHES.filter((m) => {
    if (mode === "in-play" && !m.isLive) return false;
    if (sportFilter !== "all" && m.sport !== sportFilter) return false;
    if (
      searchQuery.trim() &&
      !m.title.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const sections: {
    key: "cricket" | "soccer" | "tennis" | "horse";
    label: string;
    banner?: string;
  }[] = [
    {
      key: "cricket",
      label: "Cricket",
      banner:
        "https://s3.ap-south-1.amazonaws.com/tokyo.assets/sporticon/4.png?v=051226",
    },
    { key: "soccer", label: "Football" },
    { key: "tennis", label: "Tennis" },
    { key: "horse", label: "Horse Racing" },
  ];

  const openBetslip = (match: MatchItem, side: "back" | "lay", odds: string) => {
    setSelectedMatch(match);
    setBetSide(side);
    setBetOdds(odds);
  };

  const handleConfirmBet = () => {
    if (!user) {
      onOpenLogin();
      return;
    }
    onPlaceBet(stake);
    setBetToast(
      `Bet placed: ${betSide.toUpperCase()} @ ${betOdds} for ₹${stake}`
    );
    setSelectedMatch(null);
    setTimeout(() => setBetToast(null), 3000);
  };

  return (
    <div className="w-full bg-[#f0ece1] pb-4">
      {betToast && (
        <div className="mx-2.5 mt-2 rounded-lg bg-[#0f9d58] px-3 py-2 text-center text-xs font-bold text-white shadow">
          {betToast}
        </div>
      )}

      {/* Sports Banner Carousel */}
      <div className="relative w-full overflow-hidden bg-black">
        <img
          src={SPORTS_BANNERS[bannerIdx]}
          alt="Sports Banner"
          className="aspect-[1080/309] w-full object-cover"
        />
        <button
          type="button"
          onClick={() =>
            setBannerIdx(
              (prev) => (prev - 1 + SPORTS_BANNERS.length) % SPORTS_BANNERS.length
            )
          }
          className="absolute left-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() =>
            setBannerIdx((prev) => (prev + 1) % SPORTS_BANNERS.length)
          }
          className="absolute right-1.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white"
        >
          ›
        </button>
      </div>

      {/* Sport Category Pills + Search */}
      <div className="flex items-center bg-[#121212] px-2 py-2.5">
        <div className="slim-scroll flex flex-1 items-center gap-2.5 overflow-x-auto pr-2">
          <button
            type="button"
            onClick={() => onNavigate("casino")}
            className="relative flex shrink-0 cursor-pointer flex-col items-center gap-1"
          >
            <span className="absolute -right-1 -top-1 rounded bg-[#e60012] px-1.5 py-0.2 text-[9px] font-bold text-white">
              New
            </span>
            <div className="flex h-[38px] w-[62px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#a01c3a] to-[#5a0d1e] text-lg text-white">
              🃏
            </div>
            <span className="text-[11px] font-medium text-white">Casino</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSportFilter(sportFilter === "cricket" ? "all" : "cricket")
            }
            className="relative flex shrink-0 cursor-pointer flex-col items-center gap-1"
          >
            <span className="absolute -right-1 -top-1 rounded bg-[#e60012] px-1.5 text-[9px] font-bold text-white">
              ((•)) 6
            </span>
            <div
              className={`flex h-[38px] w-[62px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#a84d18] to-[#5e2908] text-lg text-white ${
                sportFilter === "cricket" ? "ring-2 ring-[#ffb80c]" : ""
              }`}
            >
              🏏
            </div>
            <span className="text-[11px] font-medium text-white">Cricket</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSportFilter(sportFilter === "soccer" ? "all" : "soccer")
            }
            className="relative flex shrink-0 cursor-pointer flex-col items-center gap-1"
          >
            <span className="absolute -right-1 -top-1 rounded bg-[#e60012] px-1.5 text-[9px] font-bold text-white">
              ((•)) 6
            </span>
            <div
              className={`flex h-[38px] w-[62px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#d1b448] to-[#6e5e1e] text-lg text-white ${
                sportFilter === "soccer" ? "ring-2 ring-[#ffb80c]" : ""
              }`}
            >
              ⚽
            </div>
            <span className="text-[11px] font-medium text-white">Soccer</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSportFilter(sportFilter === "tennis" ? "all" : "tennis")
            }
            className="flex shrink-0 cursor-pointer flex-col items-center gap-1"
          >
            <div
              className={`flex h-[38px] w-[62px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#499e2d] to-[#235412] text-lg text-white ${
                sportFilter === "tennis" ? "ring-2 ring-[#ffb80c]" : ""
              }`}
            >
              🎾
            </div>
            <span className="text-[11px] font-medium text-white">Tennis</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSportFilter(sportFilter === "horse" ? "all" : "horse")
            }
            className="flex shrink-0 cursor-pointer flex-col items-center gap-1"
          >
            <div
              className={`flex h-[38px] w-[62px] items-center justify-center rounded-[12px] bg-gradient-to-b from-[#36657d] to-[#1b3542] text-lg text-white ${
                sportFilter === "horse" ? "ring-2 ring-[#ffb80c]" : ""
              }`}
            >
              🐎
            </div>
            <span className="text-[11px] font-medium text-white">
              Horse Racing
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label="Search matches"
          className="ml-1 flex h-[52px] w-[52px] shrink-0 cursor-pointer items-center justify-center rounded bg-[#272727] text-white hover:bg-[#333]"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
            <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
          </svg>
        </button>
      </div>

      {searchOpen && (
        <div className="bg-[#1b2a34] px-3 py-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search teams or tournaments..."
            className="w-full rounded bg-white px-3 py-1.5 text-sm text-black focus:outline-none"
          />
        </div>
      )}

      {/* Exchange / Sportsbook Toggle */}
      <div className="bg-white px-3 py-2.5">
        <div className="grid grid-cols-2 overflow-hidden rounded-full bg-[#1e323f] p-0.5">
          <button
            type="button"
            onClick={() => setSubMode("exchange")}
            className={`cursor-pointer rounded-full py-2 text-[15px] font-bold transition-colors ${
              subMode === "exchange"
                ? "bg-[#ffb80c] text-black"
                : "text-white hover:text-[#ffb80c]"
            }`}
          >
            Exchange
          </button>
          <button
            type="button"
            onClick={() => setSubMode("sportsbook")}
            className={`cursor-pointer rounded-full py-2 text-[15px] font-bold transition-colors ${
              subMode === "sportsbook"
                ? "bg-[#ffb80c] text-black"
                : "text-white hover:text-[#ffb80c]"
            }`}
          >
            Sportsbook
          </button>
        </div>
      </div>

      {/* Highlights Header */}
      <div className="bg-[#223542] py-1.5 text-center text-[15px] font-bold text-white">
        {mode === "in-play" ? "In-Play Matches" : "Highlights"}
      </div>

      {/* Sport Sections */}
      {sections.map((sec) => {
        const list = filteredMatches.filter((m) => m.sport === sec.key);
        if (list.length === 0) return null;
        return (
          <div key={sec.key} className="mt-0.5">
            <div className="border-t border-white/15 bg-[#2a4252] py-1.5 text-center text-[14px] font-bold text-white">
              {sec.label}
            </div>
            {sec.banner && sportFilter === "all" && (
              <div className="bg-white p-1.5">
                <img
                  src={sec.banner}
                  alt={sec.label}
                  className="w-full rounded-lg object-cover"
                />
              </div>
            )}
            <div className="divide-y divide-neutral-200 bg-white">
              {list.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between px-3 py-2.5 transition-colors hover:bg-neutral-50"
                >
                  <button
                    type="button"
                    onClick={() => openBetslip(m, "back", m.back1)}
                    className="min-w-0 flex-1 cursor-pointer pr-2 text-left"
                  >
                    <div className="mb-1 flex items-center gap-1.5">
                      {m.hasFancy && (
                        <span className="rounded bg-[#0f9d58] px-1.5 py-0.2 text-[10px] font-bold italic text-white">
                          F
                        </span>
                      )}
                      {m.hasBookmaker && (
                        <span className="rounded bg-[#1a73e8] px-1.5 py-0.2 text-[10px] font-bold italic text-white">
                          B
                        </span>
                      )}
                      <span className="text-[12px] font-medium text-[#5c8a1e]">
                        {m.time}
                      </span>
                    </div>
                    <div className="truncate text-[14px] font-semibold text-[#2789ce]">
                      {m.title}
                    </div>
                  </button>

                  {/* Interactive Back / Lay Odds */}
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openBetslip(m, "back", m.back1)}
                      className="w-[46px] cursor-pointer rounded bg-[#72bbef] py-1 text-center text-[11px] font-bold text-black hover:brightness-95"
                    >
                      {m.back1}
                    </button>
                    <button
                      type="button"
                      onClick={() => openBetslip(m, "lay", m.lay1)}
                      className="w-[46px] cursor-pointer rounded bg-[#faa9ba] py-1 text-center text-[11px] font-bold text-black hover:brightness-95"
                    >
                      {m.lay1}
                    </button>
                    <button
                      type="button"
                      onClick={() => openBetslip(m, "back", m.back1)}
                      className="ml-1 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-[#2c3e50] text-xs font-bold text-white"
                    >
                      ›
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Interactive Betslip Drawer */}
      {selectedMatch && (
        <div
          className="absolute inset-0 z-40 flex items-end justify-center bg-black/55 p-3"
          onClick={() => setSelectedMatch(null)}
        >
          <div
            className="w-full rounded-2xl border border-black/15 bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between border-b pb-2">
              <div>
                <div className="text-xs font-bold uppercase text-neutral-500">
                  {betSide === "back" ? "Back (For)" : "Lay (Against)"}
                </div>
                <div className="text-sm font-bold text-[#223542]">
                  {selectedMatch.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-neutral-200 text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2 text-xs">
              <div
                className={`rounded-lg p-2 ${
                  betSide === "back" ? "bg-[#72bbef]/40" : "bg-[#faa9ba]/40"
                }`}
              >
                <div className="text-neutral-600">Odds</div>
                <div className="text-base font-bold text-black">{betOdds}</div>
              </div>
              <div className="rounded-lg bg-neutral-100 p-2">
                <div className="text-neutral-600">Est. Return</div>
                <div className="text-base font-bold text-[#0f9d58]">
                  ₹ {Math.round(stake * parseFloat(betOdds))}
                </div>
              </div>
            </div>

            <div className="mb-3 flex flex-wrap gap-1.5">
              {[100, 500, 1000, 5000, 10000].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setStake(val)}
                  className={`cursor-pointer rounded px-2.5 py-1 text-xs font-bold ${
                    stake === val
                      ? "bg-[#ffb80c] text-black"
                      : "bg-[#1e323f] text-white"
                  }`}
                >
                  +₹{val}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleConfirmBet}
              className="w-full cursor-pointer rounded-lg bg-[#ffb80c] py-2.5 text-sm font-bold text-black shadow hover:brightness-95"
            >
              {user ? `Place Bet (₹${stake})` : "Login to Place Bet"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
