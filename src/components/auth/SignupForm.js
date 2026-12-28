"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { signUp } from "@/actions/auth";
import Alert from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";

const FIELDS = ["name", "email", "password", "rePassword", "phone"];
const linkClass = "text-primary-600 hover:text-primary-700";

export default function SignupForm() {
  const [{ error, values }, formAction] = useActionState(signUp, {});
  const getError = (field) => (error?.field === field ? error.message : undefined);

  return (
    <form action={formAction} className="space-y-5">
      <Field
        label="Name"
        name="name"
        autoComplete="name"
        minLength={3}
        placeholder="Ali"
        defaultValue={values?.name}
        error={getError("name")}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="ali@example.com"
        defaultValue={values?.email}
        error={getError("email")}
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="new-password"
        minLength={6}
        placeholder="Create a strong password"
        error={getError("password")}
        hint="At least 6 characters. Letters, numbers and symbols make it stronger."
      />
      <PasswordField
        label="Confirm Password"
        name="rePassword"
        autoComplete="new-password"
        placeholder="Confirm your password"
        error={getError("rePassword")}
      />
      <Field
        label="Phone Number"
        name="phone"
        type="tel"
        autoComplete="tel"
        placeholder="01012345678"
        defaultValue={values?.phone}
        error={getError("phone")}
      />
      <label className="flex items-start gap-3 text-sm text-gray-700">
        <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-primary-600" />
        <span>
          I agree to the{" "}
          <Link href="/terms" className={linkClass}>
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className={linkClass}>
            Privacy Policy
          </Link>
        </span>
      </label>
      {error && !FIELDS.includes(error.field) && <Alert>{error.message}</Alert>}
      <SubmitButton>
        <FontAwesomeIcon icon={faUserPlus} />
        Create My Account
      </SubmitButton>
    </form>
  );
}
