"use client";

import React from "react";
import { useColorMode } from "@/context/ThemeContext";
import ContactForm from "../components/contactMeSec/ContactForm";
import ContactMeSecLocation from "../components/contactMeSec/ContactMeSecLocation";
import ContactMeSecPhone from "../components/contactMeSec/ContactMeSecPhone";
import ContactMeEmail from "../components/contactMeSec/ContactMeEmail";
import HomeSocialMediaBtn from "../components/HomeSec/HomeSocialMEdiaBtn";
import ContactMapSection from "../components/contactMeSec/ContactMapSection";
import { contactMutedText } from "../components/contactMeSec/contactStyles";

const ContactMe: React.FC = () => {
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 md:pl-28 py-12 lg:py-14">
      <div className="flex flex-col gap-10 lg:gap-16 lg:flex-row lg:items-start lg:justify-between">
        <div className="w-full lg:max-w-sm flex flex-col gap-8 text-center lg:text-left">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Get in touch
            </h2>
            <p
              className={`mt-2 text-sm md:text-base leading-relaxed max-w-md mx-auto lg:mx-0 ${contactMutedText(isLight)}`}
            >
              Open to roles, freelance work, and collaboration. Use the form or
              reach out directly.
            </p>
          </div>

          <div className="w-full text-left">
            <p
              className={`text-[11px] font-medium uppercase tracking-wider mb-3 ${contactMutedText(isLight)}`}
            >
              Direct
            </p>
            <div className="flex flex-col gap-0.5">
              <ContactMeSecLocation />
              <ContactMeSecPhone />
              <ContactMeEmail />
            </div>

            <ContactMapSection />
          </div>

          <div className="w-full flex justify-center lg:justify-start">
            <HomeSocialMediaBtn />
          </div>
        </div>

        <div className="w-full flex justify-center lg:justify-end lg:flex-1 lg:pt-1">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactMe;