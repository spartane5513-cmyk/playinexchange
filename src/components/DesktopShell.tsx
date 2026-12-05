"use client";

import React, { useState } from "react";
import { ASSETS, DESKTOP_SOCIALS, LEGAL_LINKS } from "@/data/siteData";

interface DesktopShellProps {
  children: React.ReactNode;
}

export default function DesktopShell({ children }: DesktopShellProps) {
  const [legalModal, setLegalModal] = useState<string | null>(null);

  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center bg-no-repeat md:h-screen md:overflow-hidden"
      style={{
        backgroundImage: `url("${ASSETS.desktopBanner}")`,
      }}
    >
      {/* Subtle warm vignette over desktop background */}
      <div className="pointer-events-none fixed inset-0 hidden bg-black/15 md:block" />

      <div className="relative z-10 flex h-full w-full flex-col md:flex-row md:items-center md:gap-6 md:p-5">
        {/* Left: Embedded 550px Mobile App Frame on Desktop, Fullscreen on Mobile */}
        <div className="relative h-screen w-full shrink-0 overflow-hidden bg-[#f0ece1] md:h-[calc(100vh-40px)] md:w-[460px] lg:w-[550px] md:rounded-[16px] md:border md:border-white/70 md:shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
          {children}
        </div>

        {/* Right: Brand Logo + Info Card + Socials + Legal Links (Desktop Only) */}
        <div className="hidden flex-1 flex-col items-center justify-center px-6 py-4 md:flex">
          <div className="mb-4 flex justify-center">
            <img
              src={ASSETS.logo}
              alt="Playinexchange Official Logo"
              className="h-[119px] w-[247px] object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)]"
            />
          </div>

          <div className="slim-scroll max-h-[380px] w-full max-w-[740px] overflow-y-auto rounded-[12px] bg-black/68 px-7 py-6 text-white shadow-2xl backdrop-blur-[2px]">
            <h1 className="mb-3 text-[24px] font-bold leading-snug text-white">
              Playinexchange: Live Events, Features, and Account Access
            </h1>
            <div className="space-y-3 text-[13.5px] leading-[1.6] text-white/90">
              <p>
                Playinexchange brings digital entertainment and live event
                options into one online service. Our focus stays on simple
                access, clear menus, and useful platform tools. The layout suits
                users who prefer a direct way to reach different sections.
              </p>
              <p>
                Playinexchange99 serves as the main web address linked with the
                service. The site includes access pages, support information,
                privacy details, and platform rules. It also provides different
                digital options alongside live event information.
              </p>
              <p>
                Our approach keeps the experience easy to understand. New
                visitors get clear paths for registration and login. Regular
                members get quick access to familiar sections.
              </p>
              <p>
                The service also supports different screen sizes. Flexible
                accessibility via mobile phones, tablets, laptops, and desktop
                computers is possible. It makes the platform ideal for different
                routines.
              </p>
              <h2 className="pt-2 text-[18px] font-bold text-white">
                What Is Playinexchange?
              </h2>
              <p>
                Playinexchange is a digital entertainment service with
                interactive options and event options. The platform brings
                several sections together through one online interface. Visitors
                get access to different activity formats, live event details,
                score information, and support services.
              </p>
              <h2 className="pt-2 text-[18px] font-bold text-white">
                Main Features of Playinexchange
              </h2>
              <p>
                The website uses a clean page structure. Menus help visitors
                move between the main sections without extra steps. The platform
                includes card based options, table formats, quick activities,
                live hosted sections, and digital leagues alongside real-time
                cricket, football, and tennis score updates.
              </p>
              <h2 className="pt-2 text-[18px] font-bold text-white">
                Playinexchange Customer Support and Assistance
              </h2>
              <p>
                Customer support gives visitors a direct route for help 24/7 via
                phone support, WhatsApp, and email channels. Never share your
                private password or OTP codes with anyone.
              </p>
            </div>
          </div>

          {/* FOLLOW US ON */}
          <div className="mt-5 text-center">
            <p className="mb-3 text-[12px] font-bold tracking-[0.12em] text-white uppercase drop-shadow">
              FOLLOW US ON
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {DESKTOP_SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={s.name}
                  className="transition-transform hover:scale-105"
                >
                  <img
                    src={s.icon}
                    alt={s.name}
                    className="h-[40px] w-auto object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-white/95">
            {LEGAL_LINKS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setLegalModal(label)}
                className="cursor-pointer transition-colors hover:text-[#ffb80c]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legal Info Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[#ffb80c]/40 bg-[#1c2833] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-lg font-bold text-[#ffb80c]">{legalModal}</h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm hover:bg-white/20"
              >
                ✕
              </button>
            </div>
            <p className="text-sm leading-relaxed text-white/85">
              This is the official <strong>{legalModal}</strong> overview for
              Playinexchange99. All platform activities, account verification,
              and live event markets are governed by our standard service
              guidelines and 18+ responsible entertainment policies. For
              assistance, contact our 24/7 customer support team.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

