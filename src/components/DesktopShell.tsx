"use client";

import React, { useState } from "react";
import {
  ASSETS,
  DESKTOP_SOCIALS,
  LEGAL_LINKS,
  WHATSAPP_URL,
} from "@/data/siteData";
import {
  LEGAL_PAGE_CONTENT,
  LegalSlug,
  labelToSlug,
} from "./LegalPageView";

interface DesktopShellProps {
  children: React.ReactNode;
}

export default function DesktopShell({ children }: DesktopShellProps) {
  const [legalSlug, setLegalSlug] = useState<LegalSlug | null>(null);

  return (
    <div
      className="relative min-h-[100dvh] w-full bg-cover bg-center bg-no-repeat md:h-[100dvh] md:overflow-hidden"
      style={{
        backgroundImage: `url("${ASSETS.desktopBanner}")`,
      }}
    >
      {/* Subtle warm vignette over desktop background */}
      <div className="pointer-events-none fixed inset-0 hidden bg-black/15 md:block" />

      <div className="relative z-10 flex h-full w-full flex-col md:flex-row md:items-center md:gap-5 md:p-5">
        {/* Left: Embedded Mobile App Frame on Desktop/Tablet, Fullscreen on Mobile */}
        <div className="relative h-[100dvh] w-full shrink-0 overflow-hidden bg-[#f0ece1] md:h-[calc(100dvh-40px)] md:w-[400px] lg:w-[480px] xl:w-[550px] md:rounded-[16px] md:border md:border-white/70 md:shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
          {children}
        </div>

        {/* Right: Brand Logo + Info Card + Socials + Legal Links (Tablet/Desktop Only) */}
        <div className="hidden min-w-0 flex-1 flex-col items-center justify-center px-4 py-4 md:flex lg:px-6">
          <div className="mb-4 flex justify-center">
            <img
              src={ASSETS.logo}
              alt="Playinexchange Official Logo"
              className="h-[100px] w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.75)] xl:h-[119px]"
            />
          </div>

          <div
            className="no-scrollbar max-h-[375px] w-full max-w-[740px] overflow-y-auto rounded-[12px] bg-black/62 px-7 py-6 text-white shadow-2xl backdrop-blur-[2px] xl:px-8"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            <h2 className="mb-3 text-[22px] font-bold leading-snug text-white xl:text-[23px]">
              Playinexchange: Live Events, Features, and Account Access
            </h2>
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

              <h3 className="pt-3 text-[18px] font-bold text-white">
                What Is Playinexchange?
              </h3>
              <p>
                Playinexchange is a digital entertainment service with
                interactive options and event options. The platform brings
                several sections together through one online interface. Visitors
                get access to different activity formats, live event details,
                score information, and support services.
              </p>
              <p>
                The platform also focuses on simple navigation. Menus use clear
                labels, while important sections remain easy to locate. For
                regular access, Playinexchange online services provide a central
                location for account management and available activities.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                How Does the Playinexchange Platform Work?
              </h3>
              <p>
                The Playinexchange platform uses a straightforward account based
                system. New members first complete the registration process.
                Existing members then use the login page to reach the main
                dashboard. After login, the available sections appear through the
                main navigation.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                Main Features of Playinexchange
              </h3>
              <p>
                <strong>Simple Interface:</strong> The website uses a clean page
                structure. Menus help visitors move between the main sections
                without extra steps.
              </p>
              <p>
                <strong>Different Activity Formats:</strong> The platform
                includes card based options, table formats, quick activities,
                live hosted sections, and digital leagues.
              </p>
              <p>
                <strong>Live Event Information:</strong> Selected events provide
                real time details and score updates across cricket, football,
                tennis, and other event categories.
              </p>
              <p>
                <strong>Support Services:</strong> Phone support, WhatsApp, and
                email support give visitors a direct route for help with common
                technical and account concerns.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                How Can You Access Playinexchange on Different Devices?
              </h3>
              <p>
                Smartphones offer a compact layout for users who prefer mobile
                access. Tablets provide a larger touch screen, while laptops and
                desktops give more room for dashboards and live information.
                Responsive design keeps menus and buttons usable across common
                devices.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                How to Create a Playinexchange Account
              </h3>
              <p>
                Open the Playinexchange website, select the registration option,
                enter the requested details, create a secure password, complete
                any required verification, confirm the registration, and return
                to the login page.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                Playinexchange Login Process
              </h3>
              <p>
                Visitors can log in using their registered account identifier
                and password, or via OTP login using a temporary verification
                code. Login details and OTP codes should always remain private.
              </p>

              <h3 className="pt-3 text-[18px] font-bold text-white">
                Frequently Asked Questions About Playinexchange
              </h3>
              <p>
                <strong>Does Playinexchange support mobile devices?</strong>{" "}
                Yes. Responsive design for smartphone and tablet users is used on
                the website. Desktop access is also supported.
              </p>
              <p>
                <strong>Does Playinexchange provide match score updates?</strong>{" "}
                Yes. The service provides live information and score details for
                selected events.
              </p>
              <p>
                <strong>Does it provide customer support?</strong> Yes. Customer
                support is available through phone, WhatsApp, and email
                channels.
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
                  href={WHATSAPP_URL}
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

          {/* Legal Links -> Internal Working Pages */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-white/95">
            {LEGAL_LINKS.map((label) => (
              <button
                key={label}
                type="button"
                onClick={() => setLegalSlug(labelToSlug(label))}
                className="cursor-pointer transition-colors hover:text-[#ffb80c]"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Internal Legal Page Viewer */}
      {legalSlug && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setLegalSlug(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[#ffb80c]/40 bg-[#1c2833] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
              <h3 className="text-lg font-bold text-[#ffb80c]">
                {LEGAL_PAGE_CONTENT[legalSlug].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalSlug(null)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white/10 text-sm hover:bg-white/20"
              >
                ✕
              </button>
            </div>
            <div className="space-y-4">
              {LEGAL_PAGE_CONTENT[legalSlug].sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="mb-1 text-sm font-bold text-white">
                    {sec.heading}
                  </h4>
                  <p className="text-xs leading-relaxed text-white/85">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
