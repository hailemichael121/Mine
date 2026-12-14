"use client";

import React, { useState } from "react";
import { useColorMode } from "@/context/ThemeContext";
import { validateForm } from "./formValidation";
import { ContactFormValues, initialFormValues } from "./formTypes";
import FormLabelWithError from "./FormLabelWithError";
import ContactSecFormSubmitButton from "./ContactSecFormSubmitButton";
import Captcha from "./Captcha";
import { CONTACT_FORM_ENDPOINT } from "@/config/siteContact";
import { contactMutedText } from "./contactStyles";

const ContactForm: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  const [formValues, setFormValues] =
    useState<ContactFormValues>(initialFormValues);
  const [errors, setErrors] = useState<ContactFormValues>(initialFormValues);
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isFormValid = (validationErrors: ContactFormValues) => {
    const { _hp: _honeypot, ...fieldErrors } = validationErrors;
    return Object.values(fieldErrors).every((err) => err === "");
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setIsLoading(true);
    setStatusMessage(null);

    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors) || !isCaptchaValid) {
      setStatusMessage({
        type: "error",
        text: "Check the fields below and complete verification.",
      });
      setIsLoading(false);
      return;
    }

    const meta = {
      page:
        typeof window !== "undefined"
          ? window.location.pathname || "/contact"
          : "/contact",
      tz:
        typeof Intl !== "undefined"
          ? Intl.DateTimeFormat().resolvedOptions().timeZone
          : undefined,
    };

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...formValues, meta }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (response.ok && payload?.ok !== false) {
        setStatusMessage({
          type: "success",
          text: "Message sent — I'll reply as soon as I can.",
        });
        setFormValues(initialFormValues);
        setSubmitAttempted(false);
      } else {
        throw new Error("Form submission error");
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({
        type: "error",
        text: "Could not send right now. Try again or email me directly.",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="w-full max-w-lg lg:max-w-xl">
      <div className="mb-5">
        <h3 className="text-base font-semibold tracking-tight sm:text-lg">
          Send a message
        </h3>
        <p className={`mt-1.5 text-sm leading-relaxed ${contactMutedText(isLight)}`}>
          How to reach you can be email, Telegram, or phone in one line. I
          typically respond within a couple of days.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative flex w-full flex-col gap-4">
        <input
          type="text"
          name="_hp"
          tabIndex={-1}
          autoComplete="off"
          value={formValues._hp}
          onChange={handleInputChange}
          className="absolute opacity-0 pointer-events-none h-0 w-0 overflow-hidden"
          aria-hidden
        />

        <FormLabelWithError
          label="Name"
          name="name"
          value={formValues.name}
          onChange={handleInputChange}
          error={submitAttempted ? errors.name : ""}
          autoComplete="name"
        />

        <FormLabelWithError
          label="How to reach you"
          name="reach"
          value={formValues.reach}
          onChange={handleInputChange}
          error={submitAttempted ? errors.reach : ""}
          autoComplete="email"
          placeholder="you@email.com, @telegram, or +251…"
        />

        <FormLabelWithError
          label="Subject"
          name="subject"
          value={formValues.subject}
          onChange={handleInputChange}
          error={submitAttempted ? errors.subject : ""}
        />

        <FormLabelWithError
          label="Message"
          name="message"
          value={formValues.message}
          onChange={handleInputChange}
          error={submitAttempted ? errors.message : ""}
          isTextArea
          rows={6}
        />

        <Captcha
          onVerify={setIsCaptchaValid}
          showHint={submitAttempted && !isCaptchaValid}
        />

        {statusMessage ? (
          <p
            role="status"
            className={`rounded-md border px-3 py-2 text-sm ${
              statusMessage.type === "success"
                ? isLight
                  ? "border-slate-300 text-slate-700"
                  : "border-white/20 text-white/75"
                : isLight
                  ? "border-red-300 text-red-800"
                  : "border-red-500/40 text-red-200"
            }`}
          >
            {statusMessage.text}
          </p>
        ) : null}

        <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between pt-1">
          <p className={`text-xs ${contactMutedText(isLight)}`}>
            Reach: email · @telegram · +phone (use , or / for several)
          </p>
          <ContactSecFormSubmitButton isDisabled={false} isLoading={isLoading} />
        </div>
      </form>
    </div>
  );
};

export default ContactForm;