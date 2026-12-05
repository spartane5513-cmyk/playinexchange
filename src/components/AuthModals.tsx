"use client";

import React, { useState } from "react";
import { ASSETS, LEGAL_LINKS } from "@/data/siteData";

interface AuthModalsProps {
  mode: "login" | "signup" | null;
  onClose: () => void;
  onSwitchMode: (mode: "login" | "signup") => void;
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
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!mode) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(
      mode === "login"
        ? "Demo UI: Login request submitted."
        : "Demo UI: Registration request submitted."
    );
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col overflow-y-auto bg-[#ffb80c] mobile-scroll">
      {/* Top Curved Dark Athletes Header */}
      <div className="relative h-[240px] w-full shrink-0 overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-75"
          style={{
            backgroundImage: `url("${ASSETS.modalAthletesBanner}")`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/95" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-black bg-black/70 text-lg font-bold text-[#ffb80c] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] hover:bg-black"
        >
          ✕
        </button>

        {/* Centered Brand Logo */}
        <div className="relative z-10 flex h-full items-end justify-center pb-8">
          <img
            src={ASSETS.logo}
            alt="Playinexchange"
            className="h-[88px] w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Curved Gold Bottom Edge */}
        <svg
          viewBox="0 0 550 38"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-[34px] w-full"
        >
          <path
            d="M0,0 Q275,46 550,0 L550,38 L0,38 Z"
            fill="#ffb80c"
          />
          <path
            d="M0,0 Q275,46 550,0"
            fill="none"
            stroke="#d49600"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Golden Form Body */}
      <div className="flex flex-1 flex-col items-center px-8 pb-8 pt-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[400px] space-y-3.5"
        >
          {mode === "login" ? (
            <>
              <input
                type="text"
                placeholder="Username / Email / Phone"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[48px] w-full cursor-pointer rounded-[8px] border border-black text-[18px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Login
              </button>
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="h-[44px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-[44px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-[44px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="h-[44px] w-full rounded-[6px] border border-black/15 bg-white px-3.5 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <button
                type="submit"
                className="h-[48px] w-full cursor-pointer rounded-[8px] border border-black text-[18px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                Sign up
              </button>
            </>
          )}
        </form>

        {feedback && (
          <div className="mt-3 rounded-md bg-black/85 px-4 py-1.5 text-xs font-semibold text-[#ffb80c]">
            {feedback}
          </div>
        )}

        {/* Switch Mode & Forgot Password */}
        <div className="mt-4 text-center text-[14px] text-black">
          {mode === "login" ? (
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
                onClick={() =>
                  setFeedback("Demo UI: Password recovery link sent.")
                }
                className="mt-2 cursor-pointer font-medium text-black hover:underline"
              >
                Forgot Password ?
              </button>
            </>
          ) : (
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
        </div>

        {/* OR Divider */}
        <div className="relative my-5 flex w-full max-w-[400px] items-center justify-center">
          <div className="h-[1px] w-full bg-black/20" />
          <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-[12px] font-bold text-black shadow-sm">
            or
          </span>
        </div>

        {/* Google / Facebook / OTP */}
        <div className="flex items-center justify-center gap-12">
          <button
            type="button"
            onClick={() => setFeedback("Demo UI: Google sign-in selected.")}
            className="flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.googleIcon}
              alt="Google"
              className="h-8 w-8 object-contain"
            />
          </button>
          <button
            type="button"
            onClick={() => setFeedback("Demo UI: Facebook sign-in selected.")}
            className="flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-white shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.facebookIcon}
              alt="Facebook"
              className="h-11 w-11 object-cover"
            />
          </button>
          <button
            type="button"
            onClick={() => setFeedback("Demo UI: OTP sign-in selected.")}
            className="flex h-11 w-11 cursor-pointer items-center justify-center overflow-hidden rounded-full shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.otpIcon}
              alt="OTP"
              className="h-11 w-11 object-contain"
            />
          </button>
        </div>

        {/* Modal Footer Legal Links */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[11.5px] font-medium text-black/75">
          {LEGAL_LINKS.map((label, idx) => (
            <React.Fragment key={label}>
              <span className="cursor-pointer hover:underline">{label}</span>
              {idx < LEGAL_LINKS.length - 1 && <span>|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

