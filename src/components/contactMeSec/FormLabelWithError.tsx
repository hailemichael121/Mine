"use client";

import React, { useState, useId } from "react";
import { useColorMode } from "@/context/ThemeContext";
import { contactFieldClasses, contactMutedText } from "./contactStyles";

interface Props {
  label: string;
  name: string;
  value: string;
  onChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  error: string;
  type?: string;
  isTextArea?: boolean;
  isDisabled?: boolean;
  autoComplete?: string;
  rows?: number;
  placeholder?: string;
}

const FormLabelWithError: React.FC<Props> = ({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  isTextArea = false,
  isDisabled = false,
  autoComplete,
  rows = 6,
  placeholder,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const { colorMode } = useColorMode();
  const isLight = colorMode === "light";
  const id = useId();
  const errorId = `${id}-error`;

  const fieldClass = contactFieldClasses(isLight, {
    error: Boolean(error),
    focused: isFocused,
  });

  return (
    <div className="flex w-full flex-col gap-1.5">
      <label
        htmlFor={id}
        className={`text-[11px] font-medium tracking-wide uppercase ${contactMutedText(isLight)}`}
      >
        {label}
      </label>

      {!isTextArea ? (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={isDisabled}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClass} h-11`}
        />
      ) : (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          rows={rows}
          disabled={isDisabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${fieldClass} min-h-[140px] resize-y py-3 leading-relaxed`}
        />
      )}

      {error ? (
        <p id={errorId} className="text-xs font-medium text-red-500/90">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default FormLabelWithError;