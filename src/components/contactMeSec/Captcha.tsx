"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
});

interface CaptchaProps {
  onVerify: (isVerified: boolean) => void;
  isDisabled?: boolean;
}

const Captcha: React.FC<CaptchaProps> = ({ onVerify }) => {
  const [isVerified, setIsVerified] = useState(false);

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
    <div className="w-full flex flex-col items-center gap-2 my-2">
      <ReCAPTCHA
        sitekey="6LePgrkqAAAAAArc6ZeYcz-u6rws1jPz8-Bqbe0J"
        onChange={handleCaptchaChange}
      />
      {!isVerified && (
        <p className="text-xs text-amber-500 font-medium">
          Please complete the CAPTCHA to proceed.
        </p>
      )}
    </div>
  );
};

export default Captcha;
