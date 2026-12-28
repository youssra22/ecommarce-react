"use client";

import { useActionState } from "react";
import { faEnvelope, faKey, faLock } from "@fortawesome/free-solid-svg-icons";
import { resetPassword } from "@/actions/auth";
import Alert from "@/components/ui/Alert";
import Field from "@/components/ui/Field";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";

const textButtonClass = "font-medium text-primary-600 hover:text-primary-700";

export default function ResetPasswordForm() {
  const [state, formAction] = useActionState(resetPassword, { step: "email", email: "" });
  const { step, email, error } = state;
  const isMismatch = error?.field === "rePassword";

  return (
    <form key={step} action={formAction} className="space-y-6">
      {step === "email" && (
        <Field
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          icon={faEnvelope}
          placeholder="Enter your email address"
          defaultValue={email}
        />
      )}
      {step === "code" && (
        <>
          <Alert type="success">We sent a reset code to {email}.</Alert>
          <Field
            label="Reset Code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            autoFocus
            icon={faKey}
            placeholder="Enter the code from the email"
          />
        </>
      )}
      {step === "password" && (
        <>
          <PasswordField
            label="New Password"
            name="password"
            autoComplete="new-password"
            autoFocus
            minLength={6}
            icon={faLock}
            placeholder="Enter your new password"
            hint="At least 6 characters. Letters, numbers and symbols make it stronger."
          />
          <PasswordField
            label="Confirm Password"
            name="rePassword"
            autoComplete="new-password"
            icon={faLock}
            placeholder="Confirm your new password"
            error={isMismatch ? error.message : undefined}
          />
        </>
      )}

      {error && !isMismatch && <Alert>{error.message}</Alert>}

      <SubmitButton>
        {step === "email" && "Send Reset Code"}
        {step === "code" && "Verify Code"}
        {step === "password" && "Reset Password"}
      </SubmitButton>

      {step === "code" && (
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <button
            type="submit"
            name="intent"
            value="resend"
            formNoValidate
            className={textButtonClass}
          >
            Resend code
          </button>
          <button
            type="submit"
            name="intent"
            value="restart"
            formNoValidate
            className={textButtonClass}
          >
            Use a different email
          </button>
        </div>
      )}
    </form>
  );
}
