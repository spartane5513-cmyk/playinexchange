"use client";

import React, { useEffect, useState } from "react";
import { ASSETS, AppTab, HOME_CARDS, PROMO_BANNERS } from "@/data/siteData";

interface HomeViewProps {
  onNavigate: (tab: AppTab, subTitle?: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setSlideIdx(
      (prev) => (prev - 1 + PROMO_BANNERS.length) % PROMO_BANNERS.length
    );
  const nextSlide = () =>
    setSlideIdx((prev) => (prev + 1) % PROMO_BANNERS.length);

  return (
    <div className="w-full bg-[#f0ece1]">
      {/* Promo Banner Carousel */}
      <div className="relative w-full overflow-hidden bg-black">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${slideIdx * 100}%)` }}
        >
          {PROMO_BANNERS.map((banner, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onNavigate(banner.targetTab || "home")}
              className="w-full shrink-0 cursor-pointer"
            >
              <img
                src={banner.src}
                alt={banner.alt}
                className="aspect-[1080/309] w-full object-cover"
              />
            </button>
          ))}
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner"
          className="absolute left-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/50"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          className="absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/25 text-white hover:bg-black/50"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white">
            <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
          </svg>
        </button>
      </div>

      {/* 32 Game Cards Grid */}
      <div className="grid grid-cols-2 gap-2 px-2.5 py-2.5">
        {HOME_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onNavigate(card.targetTab, card.title)}
            className={`candy-border group relative cursor-pointer overflow-hidden bg-[#1a1a1a] text-left transition-transform active:scale-[0.99] ${card.fullWidth
              ? "col-span-2 aspect-[1080/414]"
              : "col-span-1 aspect-[1080/840]"
              }`}
          >
            <img
              src={card.img}
              alt={card.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />

            {/* Live Sports Right Overlay */}
            {card.liveCounts && (
              <div className="absolute right-0 top-0 bottom-[34px] flex w-[34%] flex-col justify-center bg-black/60 px-2.5 py-2 text-white backdrop-blur-[1px]">
                <div className="mb-1.5 flex items-center justify-center">
                  <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#e60012] px-2 py-0.5 text-[12px] font-bold tracking-wide text-white shadow">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    LIVE
                  </span>
                </div>
                <div className="space-y-1 text-[12px] font-medium">
                  <div className="flex items-center justify-between">
                    <span>Cricket</span>
                    <span className="flex h-[18px] w-[20px] items-center justify-center rounded-[2px] bg-white text-[11px] font-bold text-black">
                      {card.liveCounts.cricket}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Soccer</span>
                    <span className="flex h-[18px] w-[20px] items-center justify-center rounded-[2px] bg-white text-[11px] font-bold text-black">
                      {card.liveCounts.soccer}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tennis</span>
                    <span className="flex h-[18px] w-[20px] items-center justify-center rounded-[2px] bg-white text-[11px] font-bold text-black">
                      {card.liveCounts.tennis}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Live SVG Badge on Sports - Inplay */}
            {card.hasLiveBadge && (
              <img
                src={ASSETS.liveIcon}
                alt="Live"
                className="pointer-events-none absolute right-2 top-2 h-[32px] w-auto object-contain drop-shadow"
              />
            )}

            {/* Bottom Title + Slanted Play Now */}
            <div className="entrance-title absolute bottom-0 left-0 right-0 flex h-[34px] items-center justify-between">
              <span className="truncate pl-2.5 pr-1 text-[15px] font-bold text-white sm:text-[17px]">
                {card.title}
              </span>
              <span className="play-now-btn flex h-full shrink-0 items-center text-[13px] font-bold text-black sm:text-[14px]">
                Play Now
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

