"use client";

import React from "react";
import { WHATSAPP_URL } from "@/data/siteData";

export type LegalSlug = "policy" | "rnr" | "kyc" | "rg" | "tnc" | "au";

export const LEGAL_PAGE_CONTENT: Record<
  LegalSlug,
  { title: string; sections: { heading: string; body: string }[] }
> = {
  policy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "1. Information Collection",
        body: "Playinexchange99 collects only the information necessary to provide account access, live event updates, and customer support. This may include contact details, device information, and session preferences.",
      },
      {
        heading: "2. Use of Data & Cookies",
        body: "We use standard browser storage and cookies to maintain session stability, remember display preferences, and improve platform speed across mobile and desktop devices.",
      },
      {
        heading: "3. Data Protection & Security",
        body: "Account credentials and verification codes (OTPs) are strictly confidential. Playinexchange99 never asks users to share passwords or private OTP codes via unofficial channels.",
      },
    ],
  },
  rnr: {
    title: "Rules and Regulations",
    sections: [
      {
        heading: "1. General Exchange & Sportsbook Rules",
        body: "All event markets, odds, and settlements are governed by official tournament outcomes and platform market rules displayed for each event.",
      },
      {
        heading: "2. Live Event & Void Conditions",
        body: "In the event of abandoned, postponed, or cancelled matches, unsettled markets are handled in accordance with standard exchange and sportsbook settlement guidelines.",
      },
      {
        heading: "3. Fair Play Policy",
        body: "Automated scraping, syndicate manipulation, or multiple-account abuse is prohibited and may result in market suspension or account review.",
      },
    ],
  },
  kyc: {
    title: "KYC (Know Your Customer)",
    sections: [
      {
        heading: "1. Identity Verification",
        body: "To keep accounts secure and prevent unauthorized access, users may be asked to verify their identity and age (18+) using valid government-issued documentation.",
      },
      {
        heading: "2. Payment Method Ownership",
        body: "Deposits and withdrawals must be made using payment methods registered in the account holder's own name to ensure smooth and fast processing.",
      },
      {
        heading: "3. Verification Support",
        body: "Our 24/7 support team is available via WhatsApp and official channels to assist with any KYC verification questions.",
      },
    ],
  },
  rg: {
    title: "Responsible Gaming",
    sections: [
      {
        heading: "1. 18+ Only",
        body: "Playinexchange99 is strictly intended for users aged 18 years and older. Underage access is strictly prohibited.",
      },
      {
        heading: "2. Play Responsibly",
        body: "Digital entertainment and live sports exchange should always remain a form of leisure. Never chase losses or commit funds beyond what you can afford.",
      },
      {
        heading: "3. Self-Control & Assistance",
        body: "If you wish to take a break or set limits on your account activity, contact our 24/7 customer support team for immediate assistance.",
      },
    ],
  },
  tnc: {
    title: "Terms and Conditions",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        body: "By accessing Playinexchange99, you agree to abide by these Terms and Conditions, along with our Privacy Policy, Rules and Regulations, and Responsible Gaming guidelines.",
      },
      {
        heading: "2. Account Responsibility",
        body: "Members are responsible for maintaining the confidentiality of their login credentials and all activity conducted under their registered profile.",
      },
      {
        heading: "3. Service Updates",
        body: "Playinexchange99 reserves the right to update platform features, promotional terms, and service guidelines at any time.",
      },
    ],
  },
  au: {
    title: "About Us",
    sections: [
      {
        heading: "Welcome to Playinexchange99",
        body: "Playinexchange99 brings live sports exchange, sportsbook highlights, live-hosted casino studios, and instant digital entertainment together into one fast, mobile-first platform.",
      },
      {
        heading: "Key Highlights",
        body: "Enjoy instant deposits and superfast withdrawals, 24/7 customer support, player-to-player transfers, live event streaming, and cross-device compatibility on mobile, tablet, and desktop.",
      },
    ],
  },
};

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
  onBack: () => void;
}

export default function LegalPageView({ slug, onBack }: LegalPageViewProps) {
  const page = LEGAL_PAGE_CONTENT[slug];

  return (
    <div className="min-h-full w-full bg-[#f0ece1] px-3.5 py-4">
      <div className="mb-3 flex items-center justify-between rounded-lg bg-[#223542] px-3.5 py-2.5 text-white">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded bg-white/15 px-2.5 py-1 text-xs font-bold text-white hover:bg-white/25"
        >
          ← Back
        </button>
        <h2 className="text-[15px] font-bold text-[#ffb80c]">{page.title}</h2>
        <span className="w-12" />
      </div>

      <div className="space-y-3 rounded-xl bg-white p-4 text-[#212529] shadow-sm">
        {page.sections.map((sec) => (
          <div key={sec.heading} className="border-b border-neutral-100 pb-3 last:border-none last:pb-0">
            <h3 className="mb-1 text-[14px] font-bold text-[#223542]">
              {sec.heading}
            </h3>
            <p className="text-[13px] leading-relaxed text-neutral-700">
              {sec.body}
            </p>
          </div>
        ))}

        <div className="pt-2">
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

