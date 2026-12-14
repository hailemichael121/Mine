"use client";

import React from "react";
import { FiPhone } from "react-icons/fi";
import { SITE_CONTACT } from "@/config/siteContact";
import ContactDetailRow from "./ContactDetailRow";

const ContactMeSecPhone: React.FC = () => {
  return (
    <ContactDetailRow icon={FiPhone} href={`tel:${SITE_CONTACT.phoneTel}`}>
      {SITE_CONTACT.phoneDisplay}
    </ContactDetailRow>
  );
};

export default ContactMeSecPhone;