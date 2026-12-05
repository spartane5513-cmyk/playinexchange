"use client";

import React, { useState } from "react";
import { ASSETS, LEGAL_LINKS } from "@/data/siteData";

export type AuthModalMode = "login" | "signup" | "otp" | "forgot" | null;

interface AuthModalsProps {
  mode: AuthModalMode;
  onClose: () => void;
  onSwitchMode: (mode: AuthModalMode) => void;
  onAuthSuccess: (username: string) => void;
}

export default function AuthModals({
  mode,
  onClose,
  onSwitchMode,
  onAuthSuccess,
}: AuthModalsProps) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!mode) return null;

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "otp" && !otpSent) {
      setOtpSent(true);
      showToast("OTP sent to your mobile number (use any 4-6 digits).");
      return;
    }
    if (mode === "forgot") {
      showToast("Password reset instructions sent.");
      setTimeout(() => onSwitchMode("login"), 1200);
      return;
    }
    const name =
      identifier.trim() || (phone.trim() ? `Player_${phone.slice(-4)}` : "DemoUser");
    onAuthSuccess(name);
    onClose();
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col overflow-y-auto bg-[#ffb80c] mobile-scroll">
      {/* Top Curved Dark Athletes Header */}
      <div className="relative h-[340px] w-full shrink-0 overflow-hidden bg-black">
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
      <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-4">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-[440px] space-y-4"
        >
          {mode === "login" && (
            <>
              <input
                type="text"
                placeholder="Username / Email / Phone"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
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
                required
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-[46px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[15px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              <input
                type="tel"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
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
                required
                className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
              />
              {otpSent && (
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  required
                  className="h-[50px] w-full rounded-[6px] border border-black/15 bg-white px-4 text-[16px] text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-black/40"
                />
              )}
              <button
                type="submit"
                className="h-[52px] w-full cursor-pointer rounded-[8px] border border-black text-[19px] font-bold text-[#ffb80c] shadow-md transition-transform active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(-180deg, rgb(70, 70, 70) 15%, rgb(18, 18, 18) 100%)",
                }}
              >
                {otpSent ? "Confirm" : "Send OTP"}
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
                required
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

        {feedback && (
          <div className="mt-3 rounded-md bg-black/85 px-4 py-1.5 text-center text-xs font-semibold text-[#ffb80c]">
            {feedback}
          </div>
        )}

        {/* Switch Mode & Forgot Password */}
        <div className="mt-4 text-center text-[15px] text-black">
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
                className="mt-2.5 cursor-pointer font-medium text-black hover:underline"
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
              onClick={() => {
                setOtpSent(false);
                onSwitchMode("login");
              }}
              className="cursor-pointer font-semibold text-[#2789ce] hover:underline"
            >
              Back to Password Login
            </button>
          )}
        </div>

        {/* OR Divider */}
        <div className="relative my-5 flex w-full max-w-[440px] items-center justify-center">
          <div className="h-[1px] w-full bg-white/50" />
          <span className="absolute flex h-7 w-7 items-center justify-center rounded-full bg-white text-[13px] font-bold text-black shadow-sm">
            or
          </span>
        </div>

        {/* Google / Facebook / OTP */}
        <div className="mt-1 flex items-center justify-center gap-16">
          <button
            type="button"
            onClick={() => {
              onAuthSuccess("GoogleUser");
              onClose();
            }}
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
            onClick={() => {
              onAuthSuccess("FacebookUser");
              onClose();
            }}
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
            onClick={() => {
              setOtpSent(false);
              onSwitchMode("otp");
            }}
            className="flex h-12 w-12 cursor-pointer items-center justify-center overflow-hidden rounded-full shadow transition-transform hover:scale-105"
          >
            <img
              src={ASSETS.otpIcon}
              alt="OTP"
              className="h-12 w-12 object-contain"
            />
          </button>
        </div>

        {/* Modal Footer Legal Links */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-[12.5px] font-medium text-black/75">
          {LEGAL_LINKS.map((label, idx) => (
            <React.Fragment key={label}>
              <span
                onClick={() => showToast(`${label}: Standard 18+ platform policy.`)}
                className="cursor-pointer hover:underline"
              >
                {label}
              </span>
              {idx < LEGAL_LINKS.length - 1 && <span>|</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
