"use client";

import React from "react";
import { CiLocationOn } from "react-icons/ci";
import { SITE_CONTACT } from "@/config/siteContact";
import ContactDetailRow from "./ContactDetailRow";

const ContactMeSecLocation: React.FC = () => {
  return (
    <ContactDetailRow icon={CiLocationOn}>
      {SITE_CONTACT.locationLine}
    </ContactDetailRow>
  );
};

export default ContactMeSecLocation;