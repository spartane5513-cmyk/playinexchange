"use client";

import React from "react";
import legalContent from "@/data/legalContent.json";
import { WHATSAPP_URL } from "@/data/siteData";

export type LegalSlug = "policy" | "rnr" | "kyc" | "rg" | "tnc" | "au";

interface ContentBlock {
  tag: string;
  text: string;
}

const TITLES: Record<LegalSlug, string> = {
  policy: "Privacy Policy",
  rnr: "Rules and Regulations",
  kyc: "KYC",
  rg: "Responsible Gaming",
  tnc: "Terms and Conditions",
  au: "About Us",
};

const SKIP_TEXTS = new Set([
  "News",
  "Privacy Policy",
  "Rules and Regulations",
  "KYC Policy",
  "Responsible Gaming",
  "Terms and Conditions",
  "About Us",
  "Exchange - InPlay",
  "Sportsbook - InPlay",
  "MultiMarket",
  "Live-Casino",
  "Slots",
  "Loading...",
]);

export function labelToSlug(label: string): LegalSlug {
  switch (label) {
    case "Privacy Policy":
      return "policy";
    case "Rules and Regulations":
      return "rnr";
    case "KYC":
      return "kyc";
    case "Responsible Gaming":
      return "rg";
    case "Terms and Conditions":
      return "tnc";
    case "About Us":
    default:
      return "au";
  }
}

interface LegalPageViewProps {
  slug: LegalSlug;
  onBack?: () => void;
}

export default function LegalPageView({ slug }: LegalPageViewProps) {
  const title = TITLES[slug];
  const rawBlocks = (legalContent as Record<LegalSlug, ContentBlock[]>)[slug] || [];
  // Skip the first SEO H1 and header/bar artifacts
  const blocks = rawBlocks.filter((b, idx) => {
    if (idx === 0 && b.tag === "H1") return false;
    if (SKIP_TEXTS.has(b.text)) return false;
    return true;
  });

  return (
    <div className="w-full bg-white">
      {/* Dark Slate Section Title Bar (matches playinexchange99.com) */}
      <div className="bg-[#223542] py-2 text-center text-[15px] font-bold text-white">
        {title}
      </div>

      {/* Exact Verbatim Content Body */}
      <div className="px-5 py-6 text-[#212529]">
        <div className="space-y-3">
          {blocks.map((block, idx) => {
            if (block.tag === "H1" || (idx === 0 && block.tag === "H2")) {
              return (
                <h1
                  key={idx}
                  className="mb-3 border-b border-neutral-200 pb-3 text-[23px] font-medium leading-snug text-[#1e323f]"
                >
                  {block.text}
                </h1>
              );
            }
            if (block.tag === "H2") {
              return (
                <h2
                  key={idx}
                  className="pt-3 text-[18px] font-bold leading-snug text-[#1e323f]"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.tag === "H3") {
              return (
                <h3
                  key={idx}
                  className="pt-2 text-[15.5px] font-bold leading-snug text-[#223542]"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.tag === "H4") {
              return (
                <h4
                  key={idx}
                  className="pt-1.5 text-[14.5px] font-semibold text-[#223542]"
                >
                  {block.text}
                </h4>
              );
            }
            if (block.tag === "LI") {
              return (
                <div
                  key={idx}
                  className="flex items-start gap-2 pl-2 text-[13.5px] leading-relaxed text-neutral-700"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#223542]" />
                  <span>{block.text}</span>
                </div>
              );
            }
            return (
              <p
                key={idx}
                className="text-[13.5px] leading-relaxed text-neutral-700"
              >
                {block.text}
              </p>
            );
          })}
        </div>

        <div className="mt-6 pt-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1fd159] py-2.5 text-sm font-bold text-white shadow transition-transform hover:scale-[1.01]"
          >
            <span>Need Help? Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
