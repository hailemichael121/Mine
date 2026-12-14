export interface ContactFormValues {
  name: string;
  /** Email, @telegram, t.me/…, and/or phone — comma or / separated. */
  reach: string;
  subject: string;
  message: string;
  /** Honeypot — must stay empty (bots only). */
  _hp: string;
}

export const initialFormValues: ContactFormValues = {
  name: "",
  reach: "",
  subject: "",
  message: "",
  _hp: "",
};
