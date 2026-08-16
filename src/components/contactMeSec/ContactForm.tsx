"use client";

import React, { useState } from "react";
import { validateForm } from "./formValidation";
import { ContactFormValues, initialFormValues } from "./formTypes";
import FormLabelWithError from "./FormLabelWithError";
import ContactSecFormSubmitButton from "./ContactSecFormSubmitButton";
import Captcha from "./Captcha";

const FORMSPREE_URL = "https://formspree.io/f/mdkdpjyg";

const ContactForm: React.FC = () => {
  const [formValues, setFormValues] =
    useState<ContactFormValues>(initialFormValues);
  const [errors, setErrors] = useState<ContactFormValues>(initialFormValues);
  const [isCaptchaValid, setIsCaptchaValid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCaptchaVerify = (isValid: boolean) => {
    setIsCaptchaValid(isValid);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const isFormValid = (validationErrors: ContactFormValues) => {
    return Object.values(validationErrors).every((err) => err === "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusMessage(null);

    const validationErrors = validateForm(formValues);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors) || !isCaptchaValid) {
      setStatusMessage({
        type: "error",
        text: "Please fill out all fields correctly and complete the CAPTCHA.",
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formValues),
      });

      if (response.ok) {
        setStatusMessage({
          type: "success",
          text: "Thank you for your message! I'll get back to you shortly.",
        });
        setFormValues(initialFormValues);
      } else {
        throw new Error("Form submission error");
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({
        type: "error",
        text: "Something went wrong sending your message. Please try again later.",
      });
    }

    setIsLoading(false);
  };

  return (
    <div className="w-full p-4 rounded-xl">
      <form onSubmit={handleSubmit} className="w-full">
        <div className="flex flex-col md:flex-row gap-6 w-full items-start">
          {/* Left column: Captcha + Name + Email + Subject */}
          <div className="flex flex-col flex-1 w-full gap-2">
            <Captcha onVerify={handleCaptchaVerify} />
            <FormLabelWithError
              label="Name"
              name="name"
              value={formValues.name}
              onChange={handleInputChange}
              error={errors.name}
              placeholder="Your Name"
            />
            <FormLabelWithError
              label="Email"
              name="email"
              type="email"
              value={formValues.email}
              onChange={handleInputChange}
              error={errors.email}
              placeholder="Your Email"
            />
            <FormLabelWithError
              label="Subject"
              name="subject"
              value={formValues.subject}
              onChange={handleInputChange}
              error={errors.subject}
              placeholder="Subject"
            />
          </div>

          {/* Right column: Message + Tooltip Info + Submit Button */}
          <div className="flex flex-col flex-1 w-full gap-4">
            <div className="relative w-full">
              <FormLabelWithError
                label="Message"
                name="message"
                value={formValues.message}
                onChange={handleInputChange}
                error={errors.message}
                placeholder="Your Message"
                isTextArea
              />

              {/* Requirement Tooltip Icon */}
              <div className="absolute top-1 right-0 z-20">
                <button
                  type="button"
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                  onClick={() => setShowTooltip((p) => !p)}
                  className="w-5 h-5 rounded-full bg-teal-500 hover:bg-teal-400 text-white text-xs font-bold flex items-center justify-center shadow-sm cursor-pointer"
                >
                  i
                </button>
                {showTooltip && (
                  <div className="absolute right-0 bottom-full mb-2 w-48 p-2.5 rounded-lg bg-black/90 text-white text-xs shadow-xl border border-white/10 z-30 pointer-events-none">
                    <ul className="list-disc pl-3.5 space-y-0.5">
                      <li>Name: ≥ 3 chars</li>
                      <li>Email: valid email</li>
                      <li>Subject: ≥ 8 chars</li>
                      <li>Message: ≥ 15 chars</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {statusMessage && (
              <div
                className={`p-3 rounded-lg text-xs font-medium w-full text-center ${
                  statusMessage.type === "success"
                    ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                    : "bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30"
                }`}
              >
                {statusMessage.text}
              </div>
            )}

            <div className="pt-2">
              <ContactSecFormSubmitButton
                isDisabled={!isCaptchaValid || !isFormValid(errors)}
                isLoading={isLoading}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
