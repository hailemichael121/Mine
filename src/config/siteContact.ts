/** Public contact details shown on the portfolio (not secrets). */
export const SITE_CONTACT = {
  city: "Addis Ababa",
  country: "Ethiopia",
  timezoneLabel: "EAT (UTC+3)",
  get locationLine() {
    return `${this.city}, ${this.country} · ${this.timezoneLabel}`;
  },
  email: "yihunaashe@gmail.com",
  phoneDisplay: "+251 937 734 685",
  phoneTel: "+251937734685",
  /** Google Maps embed — city center, not a specific employer address. */
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.33468604507!2d38.7578!3d8.9806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85bf3e6fbc27%3A0x653cd6a22f8c2a88!2sAddis%20Ababa%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1754695227228!5m2!1sen!2set",
  mapsOpenUrl:
    "https://www.google.com/maps/search/?api=1&query=Addis+Ababa%2C+Ethiopia",
} as const;

/** Contact form POST target (Netlify Function on deploy; same path with `netlify dev` locally). */
export const CONTACT_FORM_ENDPOINT = "/api/contact";