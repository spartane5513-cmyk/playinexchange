"use client";

import React from "react";
import Link from "next/link";
import {
  ASSETS,
  LEGAL_LINKS,
  MOBILE_SOCIALS,
  PAYMENT_ICONS,
  WHATSAPP_URL,
  openWhatsApp,
} from "@/data/siteData";
import { labelToSlug } from "./LegalPageView";

export default function MobileFooter() {
  return (
    <footer className="w-full bg-[#223542] px-4 pb-20 pt-6 text-white">
      {/* Top Badges Row */}
      <div className="flex items-center justify-around gap-3">
        <img
          src={ASSETS.logo}
          alt="Playinexchange Official Logo"
          width={112}
          height={54}
          className="h-[54px] w-auto object-contain"
        />
        <img
          src={ASSETS.legalBadge}
          alt="100% Legal"
          width={48}
          height={48}
          className="h-[48px] w-[48px] object-contain"
        />
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105"
        >
          <img
            src={ASSETS.supportBadge}
            alt="24/7 Support"
            width={96}
            height={40}
            className="h-[40px] w-auto object-contain"
          />
        </a>
      </div>

      {/* Join Now Title */}
      <h2 className="mt-5 text-center text-[15px] font-medium text-white/90">
        Join Now
      </h2>

      {/* 5 Feature Icons -> WhatsApp */}
      <div className="mt-4 flex flex-wrap justify-center gap-y-5">
        {ASSETS.joinFeatures.map((feat) => (
          <button
            key={feat.label}
            type="button"
            onClick={openWhatsApp}
            className="flex w-1/3 cursor-pointer flex-col items-center px-1.5 text-center"
          >
            <img
              src={feat.icon}
              alt=""
              width={30}
              height={30}
              className="mb-2 h-[30px] w-[30px] object-contain"
            />
            <span className="text-[11px] leading-[1.3] text-white/85">
              {feat.label}
            </span>
          </button>
        ))}
      </div>

      {/* Legal Links -> Real Internal Routes */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-medium text-white/95">
        {LEGAL_LINKS.map((label) => (
          <Link
            key={label}
            href={`/${labelToSlug(label)}`}
            className="transition-colors hover:text-[#ffb80c]"
          >
            {label}
          </Link>
        ))}
      </div>

      {/* Social Icons -> WhatsApp */}
      <div className="mt-5 flex items-center justify-center gap-4">
        {MOBILE_SOCIALS.map((s) => (
          <a
            key={s.name}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            title={s.name}
            className="transition-transform hover:scale-110"
          >
            <img
              src={s.icon}
              alt={s.name}
              className="h-[24px] w-[24px] object-contain"
            />
          </a>
        ))}
      </div>

      {/* Payment Icons Marquee */}
      <div className="mt-6 overflow-hidden border-t border-white/10 pt-4">
        <div className="animate-payment-marquee flex items-center gap-2.5">
          {[...PAYMENT_ICONS, ...PAYMENT_ICONS].map((src, i) => (
            <div
              key={i}
              onClick={openWhatsApp}
              className="flex h-[46px] w-[86px] shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-white/12 bg-[#1c2c37] px-2"
            >
              <img
                src={src}
                alt="Payment option"
                className="h-[36px] w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
