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
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center gap-4 w-full max-w-md p-6 rounded-2xl bg-transparent"
    >
      <FormLabelWithError
        label="Name"
        name="name"
        value={formValues.name}
        onChange={handleInputChange}
        error={errors.name}
      />

      <FormLabelWithError
        label="Email"
        name="email"
        type="email"
        value={formValues.email}
        onChange={handleInputChange}
        error={errors.email}
      />

      <FormLabelWithError
        label="Subject"
        name="subject"
        value={formValues.subject}
        onChange={handleInputChange}
        error={errors.subject}
      />

      <FormLabelWithError
        label="Message"
        name="message"
        value={formValues.message}
        onChange={handleInputChange}
        error={errors.message}
        isTextArea
      />

      <Captcha onVerify={handleCaptchaVerify} />

      {statusMessage && (
        <div
          className={`p-3 rounded-lg text-sm font-medium w-full text-center ${
            statusMessage.type === "success"
              ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
              : "bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      <ContactSecFormSubmitButton
        isDisabled={!isCaptchaValid}
        isLoading={isLoading}
      />
    </form>
  );
};

export default ContactForm;
