"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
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
      {/* Promo Banner Carousel -> Internal Navigation */}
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
              <Image
                src={banner.src}
                alt={banner.alt}
                width={1080}
                height={309}
                priority={idx === 0}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 550px"
                className="aspect-[1080/309] h-auto w-full object-cover"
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

        {/* Christmas Sleigh, Gifts & Pine Trees Overlay */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex items-end justify-between px-3">
          <svg viewBox="0 0 56 36" className="h-7 w-11 drop-shadow" aria-hidden="true">
            <rect x="4" y="14" width="22" height="18" rx="2" fill="#e11d48" />
            <rect x="13" y="14" width="4" height="18" fill="#fbbf24" />
            <rect x="4" y="21" width="22" height="4" fill="#fbbf24" />
            <rect x="28" y="20" width="16" height="12" rx="1.5" fill="#dc2626" />
            <rect x="34" y="20" width="3.5" height="12" fill="#fde047" />
          </svg>
          <div className="animate-sleigh mb-0.5 mr-6">
            <svg viewBox="0 0 64 42" className="h-8 w-12 drop-shadow-md" aria-hidden="true">
              <circle cx="34" cy="14" r="6" fill="#fde68a" />
              <path d="M27 11 Q34 2 41 11 Z" fill="#dc2626" />
              <rect x="26" y="10" width="16" height="2.5" rx="1" fill="#fff" />
              <path d="M26 20 Q34 28 42 20 L40 30 L28 30 Z" fill="#dc2626" />
              <path
                d="M12 24 Q20 34 46 32 L50 22 L16 22 Z"
                fill="#ef4444"
              />
              <path
                d="M10 35 Q28 38 52 34"
                fill="none"
                stroke="#92400e"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <svg viewBox="0 0 64 42" className="h-8 w-12 drop-shadow" aria-hidden="true">
            <polygon points="24,6 10,34 38,34" fill="#15803d" />
            <polygon points="24,6 17,18 31,18" fill="#ffffff" opacity="0.85" />
            <polygon points="44,12 32,36 56,36" fill="#166534" />
            <polygon points="44,12 38,22 50,22" fill="#ffffff" opacity="0.85" />
          </svg>
        </div>
      </div>

      {/* 32 Game Cards Grid -> Internal Navigation */}
      <div className="grid grid-cols-2 gap-2 px-2.5 py-2.5">
        {HOME_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onNavigate(card.targetTab, card.title)}
            className={`candy-border group relative cursor-pointer overflow-hidden bg-[#1a1a1a] text-left transition-transform active:scale-[0.99] ${
              card.fullWidth
                ? "col-span-2 aspect-[1080/414]"
                : "col-span-1 aspect-[1080/840]"
            }`}
          >
            <Image
              src={card.img}
              alt=""
              width={card.fullWidth ? 1080 : 540}
              height={card.fullWidth ? 414 : 420}
              priority={card.id === 1}
              loading={card.id <= 5 ? "eager" : "lazy"}
              sizes={
                card.fullWidth
                  ? "(max-width: 768px) 100vw, 550px"
                  : "(max-width: 768px) 50vw, 275px"
              }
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
                width={66}
                height={29}
                className="pointer-events-none absolute right-2 top-2 h-[32px] w-auto object-contain drop-shadow"
              />
            )}

            {/* Bottom Title + Slanted Play Now */}
            <div className="entrance-title absolute bottom-0 left-0 right-0 flex h-[34px] items-center justify-between">
              <span className="truncate pl-2.5 pr-1 text-[15px] font-bold text-white sm:text-[17px]">
                {card.title}
              </span>
              <span className="play-now-btn flex h-full shrink-0 items-center text-[13px] font-bold text-black transition-colors group-hover:bg-[#ffc838] sm:text-[14px]">
                Play Now
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
