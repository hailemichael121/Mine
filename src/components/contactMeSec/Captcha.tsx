"use client";

import { Box } from "@chakra-ui/react";
import { useState } from "react";
import dynamic from "next/dynamic";

const ReCAPTCHA = dynamic(() => import("react-google-recaptcha"), {
  ssr: false,
});

interface CaptchaProps {
  onVerify: (isVerified: boolean) => void;
  isDisabled: boolean;
}

const Captcha = ({ onVerify }: CaptchaProps) => {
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
    <Box>
      <ReCAPTCHA
        sitekey="6LePgrkqAAAAAArc6ZeYcz-u6rws1jPz8-Bqbe0J"
        onChange={handleCaptchaChange}
      />
      {!isVerified && <p>Please complete the CAPTCHA to proceed.</p>}
    </Box>
  );
};

export default Captcha;
