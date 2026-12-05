"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ASSETS, LEGAL_LINKS, WHATSAPP_URL, openWhatsApp } from "@/data/siteData";
import { labelToSlug } from "./LegalPageView";

export type AuthModalMode = "login" | "signup" | "otp" | "forgot" | null;

interface AuthModalsProps {
  mode: AuthModalMode;
  onClose: () => void;
  onSwitchMode: (mode: AuthModalMode) => void;
}

export default function AuthModals({
  mode,
  onClose,
  onSwitchMode,
}: AuthModalsProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp();
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col overflow-y-auto bg-[#ffb80c] mobile-scroll">
      {/* Top Curved Dark Athletes Header */}
      <div className="relative h-[320px] w-full shrink-0 overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-top grayscale contrast-110 opacity-95"
          style={{
            backgroundImage: `url("${ASSETS.modalAthletesBanner}")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/85" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-[54px] w-[54px] cursor-pointer items-center justify-center rounded-full border border-black bg-black/70 text-[22px] font-normal text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-colors hover:bg-black"
        >
          ✕
        </button>

        {/* Centered Brand Logo */}
        <div className="relative z-10 flex h-full items-end justify-center pb-12">
          <img
            src={ASSETS.logo}
            alt="Playinexchange"
            className="h-[104px] w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]"
          />
        </div>

        {/* Curved Gold Bottom Edge */}
        <svg
          viewBox="0 0 550 48"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-[42px] w-full"
        >
          <path d="M0,0 Q275,58 550,0 L550,48 L0,48 Z" fill="#ffb80c" />
          <path
            d="M0,0 Q275,58 550,0"
            fill="none"
            stroke="#c88d00"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Golden Form Body */}
      <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-3">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[440px] space-y-3.5"
        >
          {mode === "login" && (
            <>
              <input
                type="text"
                placeholder="Username / Email / Phone"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[52px] w-full cursor-pointer rounded-[8px] border border-black text-[19px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Login
              </button>
            </>
          )}

          {mode === "signup" && (
            <>
              <input
                type="text"
                placeholder="Username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[52px] w-full cursor-pointer rounded-[8px] border border-black text-[19px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Sign up
              </button>
            </>
          )}

          {mode === "otp" && (
            <>
              <input
                type="tel"
                placeholder="Enter Mobile Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[52px] w-full cursor-pointer rounded-[8px] border border-black text-[19px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Send OTP
              </button>
            </>
          )}

          {mode === "forgot" && (
            <>
              <input
                type="text"
                placeholder="Enter Registered Email or Phone"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[52px] w-full cursor-pointer rounded-[8px] border border-black text-[19px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Continue
              </button>
            </>
          )}
        </form>

        {/* Green WhatsApp Pill CTA inside Auth Modal */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3.5 flex w-full max-w-[440px] items-center justify-center gap-2.5 rounded-full bg-[#1fd159] py-3 text-[16px] font-bold text-white shadow-lg transition-transform hover:scale-[1.01] hover:bg-[#19ba4e]"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-6 w-6 shrink-0 fill-white"
            aria-hidden="true"
          >
            <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.347.613 4.64 1.773 6.667L2.667 29.333l6.84-1.747A13.28 13.28 0 0016.004 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.004 2.667zm7.76 18.88c-.32.907-1.853 1.733-2.573 1.84-.667.107-1.507.147-2.427-.147-.56-.173-1.28-.413-2.2-.813-3.867-1.667-6.387-5.56-6.587-5.813-.187-.253-1.573-2.093-1.573-3.987 0-1.893.987-2.827 1.347-3.213.347-.387.76-.48 1.013-.48.253 0 .507.013.733.027.24.013.547-.093.853.653.32.76 1.08 2.64 1.173 2.827.093.187.16.413.027.667-.12.253-.187.413-.373.627-.187.213-.387.48-.56.64-.187.187-.373.387-.16.76.213.373.947 1.56 2.027 2.52 1.4 1.24 2.573 1.627 2.947 1.813.373.187.587.16.8-.093.213-.253.92-1.067 1.16-1.44.24-.373.493-.307.827-.187.333.12 2.133 1.013 2.507 1.2.373.187.613.28.707.44.093.16.093.92-.227 1.827z" />
          </svg>
          <span>Get Playinexchange ID Now</span>
        </a>

        {/* Switch Mode & Forgot Password */}
        <div className="mt-3.5 text-center text-[15px] text-black">
          {mode === "login" && (
            <>
              <p>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => onSwitchMode("signup")}
                  className="cursor-pointer font-semibold text-[#2789ce] hover:underline"
                >
                  Sign Up
                </button>
              </p>
              <button
                type="button"
                onClick={() => onSwitchMode("forgot")}
                className="mt-2 cursor-pointer font-medium text-black hover:underline"
              >
                Forgot Password ?
              </button>
            </>
          )}
          {mode === "signup" && (
            <p>
              Already a member?{" "}
              <button
                type="button"
                onClick={() => onSwitchMode("login")}
                className="cursor-pointer font-semibold text-[#2789ce] hover:underline"
              >
                Sign in
              </button>
            </p>
          )}
          {(mode === "otp" || mode === "forgot") && (
            <button
              type="button"
              onClick={() => onSwitchMode("login")}
              className="cursor-pointer font-semibold text-[#2789ce] hover:underline"
            >
              Back to Password Login
            </button>
          )}
        </div>

        {/* OR Divider */}
        <div className="relative my-4 flex w-full max-w-[440px] items-center justify-center">
          <div className="h-[1px] w-full bg-white/50" />
          <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-[13px] font-bold text-black shadow-sm">
            or
          </span>
        </div>

        {/* Google / Facebook / OTP -> Redirect to WhatsApp */}
        <div className="mt-1 flex items-center justify-center gap-16">
          <button
            type="button"
            onClick={openWhatsApp}
            className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.googleIcon}
              alt="Google"
              className="h-9 w-9 object-contain"
            />
          </button>
          <button
            type="button"
            onClick={openWhatsApp}
            className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.facebookIcon}
              alt="Facebook"
              className="h-12 w-12 object-cover"
            />
          </button>
          <button
            type="button"
            onClick={() => onSwitchMode("otp")}
            className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.otpIcon}
              alt="OTP"
              className="h-12 w-12 object-contain"
            />
          </button>
        </div>

        {/* Modal Footer Legal Links -> Real Pages */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[12.5px] font-medium text-black/75">
          {LEGAL_LINKS.map((label, idx) => (
            <React.Fragment key={label}>
              <Link
                href={`/${labelToSlug(label)}`}
                onClick={onClose}
                className="hover:underline"
              >
                {label}
              </Link>
              {idx < LEGAL_LINKS.length - 1 && <span>|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
