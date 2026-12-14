import { ContactFormValues } from "./formTypes";
import { isReachValid } from "./parseReach";

export const validateForm = (values: ContactFormValues): ContactFormValues => {
  const errors: ContactFormValues = {
    name: "",
    reach: "",
    subject: "",
    message: "",
    _hp: "",
  };

  if (!/^[a-zA-Z\s]{3,}$/.test(values.name)) {
    errors.name = "Name must be at least 3 characters and can include spaces.";
  }

  if (!isReachValid(values.reach)) {
    errors.reach =
      "Use email, @telegram, t.me/username, or phone. Separate with , or /.";
  }

  if (values.subject.length < 8) {
    errors.subject = "Subject must be at least 8 characters.";
  }

  if (values.message.length < 15) {
    errors.message = "Message must be at least 15 characters.";
  }

  return errors;
};