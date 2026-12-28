"use client";

import Link from "next/link";
import { useActionState } from "react";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import { signIn } from "@/actions/auth";
import Alert from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";

export default function LoginForm({ next }) {
  const [{ error, values }, formAction] = useActionState(signIn, {});
  const getError = (field) => (error?.field === field ? error.message : undefined);

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="next" value={next} />
      <Field
        label="Email Address"
        name="email"
        type="email"
        autoComplete="email"
        icon={faEnvelope}
        placeholder="Enter your email"
        defaultValue={values?.email}
        error={getError("email")}
      />
      <div className="relative">
        <Link
          href="/forget-password"
          className="absolute top-0 right-0 text-sm font-medium text-primary-600 hover:text-primary-700"
        >
          Forgot Password?
        </Link>
        <PasswordField
          label="Password"
          name="password"
          autoComplete="current-password"
          icon={faLock}
          placeholder="Enter your password"
          error={getError("password")}
        />
      </div>
      <label className="flex items-center gap-3 text-sm text-gray-700">
        <input
          type="checkbox"
          name="keepSignedIn"
          defaultChecked={values?.keepSignedIn === "on"}
          className="h-4 w-4 accent-primary-600"
        />
        Keep me signed in
      </label>
      {error && !error.field && <Alert>{error.message}</Alert>}
      <SubmitButton>Sign In</SubmitButton>
    </form>
  );
}
