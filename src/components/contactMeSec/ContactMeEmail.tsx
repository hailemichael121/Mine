"use client";

import React from "react";
import { TfiEmail } from "react-icons/tfi";
import { SITE_CONTACT } from "@/config/siteContact";
import ContactDetailRow from "./ContactDetailRow";

const ContactMeEmail: React.FC = () => {
  return (
    <ContactDetailRow
      icon={TfiEmail}
      href={`mailto:${SITE_CONTACT.email}`}
    >
      {SITE_CONTACT.email}
    </ContactDetailRow>
  );
};

export default ContactMeEmail;