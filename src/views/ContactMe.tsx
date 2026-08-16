"use client";

import React from "react";
import ContactForm from "../components/contactMeSec/ContactForm";
import ContactMeSecLocation from "../components/contactMeSec/ContactMeSecLocation";
import ContactMeEmail from "../components/contactMeSec/ContactMeEmail";
import HomeSocialMediaBtn from "../components/HomeSec/HomeSocialMEdiaBtn";

const ContactMe: React.FC = () => {
  return (
    <section className="w-full py-12 px-4 sm:px-6 md:px-8 md:pl-28 max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-center gap-12 lg:gap-16">
      {/* Direct Contact Info & Map */}
      <div className="w-full md:w-[45%] lg:w-[40%] flex flex-col items-center md:items-start text-center md:text-left gap-6">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          Get in touch
        </h2>

        <p className="text-sm md:text-base opacity-80 leading-relaxed max-w-md">
          I&apos;m looking for great new opportunities so my inbox is always
          open. Whether you have a question or just want to say hi, I&apos;ll try
          my best to get back to you!
        </p>

        <div className="flex flex-col gap-2 w-full max-w-md">
          <ContactMeSecLocation />
          <ContactMeEmail />

          {/* Embedded Google Map */}
          <div className="w-full rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-md mt-4 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.557612703029!2d38.75097857523276!3d9.01278988924207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85c05e60700f%3A0xa36a7386b90fa43b!2sBank%20Of%20Abyssinia%20Head%20Office!5e0!3m2!1sen!2set!4v1754695227228!5m2!1sen!2set"
              width="100%"
              height="200"
              style={{
                border: 0,
                filter: "grayscale(60%) contrast(0.9)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full hover:filter-none transition-all duration-300"
            />
          </div>
        </div>

        <div className="w-full max-w-md">
          <HomeSocialMediaBtn />
        </div>
      </div>

      {/* Contact Form */}
      <div className="w-full md:w-[55%] lg:w-[50%] flex justify-center">
        <ContactForm />
      </div>
    </section>
  );
};

export default ContactMe;
