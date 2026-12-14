"use client";

import React, { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { useColorMode } from "@/context/ThemeContext";
import { contactMutedText } from "./contactStyles";

interface CaptchaProps {
  onVerify: (isVerified: boolean) => void;
  showHint?: boolean;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify, showHint = false }) => {
  const [isVerified, setIsVerified] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCaptchaChange = (token: string | null) => {
    const verified = Boolean(token);
    setIsVerified(verified);
    onVerify(verified);
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <span
        className={`text-[11px] font-medium tracking-wide uppercase ${contactMutedText(isLight)}`}
      >
        Verification
      </span>
      <div className="flex w-full justify-start overflow-hidden rounded-md">
        {mounted ? (
          <ReCAPTCHA
            sitekey="6LePgrkqAAAAAArc6ZeYcz-u6rws1jPz8-Bqbe0J"
            onChange={handleCaptchaChange}
          />
        ) : (
          <div
            className={`h-[78px] w-[304px] animate-pulse rounded-md border ${
              isLight ? "border-slate-200" : "border-white/15"
            }`}
          />
        )}
      </div>
      {showHint && !isVerified ? (
        <p className={`text-xs ${contactMutedText(isLight)}`}>
          Complete verification to send your message.
        </p>
      ) : null}
    </div>
  );
};

export default Captcha;