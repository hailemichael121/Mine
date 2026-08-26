"use client";

import React, { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";

interface CaptchaProps {
  onVerify: (isVerified: boolean) => void;
  isDisabled?: boolean;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify }) => {
  const [isVerified, setIsVerified] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCaptchaChange = (token: string | null) => {
    if (token) {
      setIsVerified(true);
      onVerify(true);
    } else {
      setIsVerified(false);
      onVerify(false);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-2 my-2 min-h-[78px]">
      {mounted ? (
        <ReCAPTCHA
          sitekey="6LePgrkqAAAAAArc6ZeYcz-u6rws1jPz8-Bqbe0J"
          onChange={handleCaptchaChange}
        />
      ) : (
        <div className="w-[304px] h-[78px] rounded bg-gray-100 dark:bg-gray-800 animate-pulse" />
      )}
      {!isVerified && (
        <p className="text-xs text-amber-500 font-medium">
          Please complete the CAPTCHA to proceed.
        </p>
      )}
    </div>
  );
};

export default Captcha;
