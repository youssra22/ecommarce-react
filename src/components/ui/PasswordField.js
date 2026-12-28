"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import Field from "./Field";

export default function PasswordField(props) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <Field {...props} type={isVisible ? "text" : "password"}>
      <button
        type="button"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onClick={() => setIsVisible(!isVisible)}
        className="absolute top-1/2 right-2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-gray-400 transition-colors hover:text-gray-600"
      >
        <FontAwesomeIcon icon={isVisible ? faEyeSlash : faEye} />
      </button>
    </Field>
  );
}
