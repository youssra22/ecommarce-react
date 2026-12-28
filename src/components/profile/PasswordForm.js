"use client";

import { useActionState } from "react";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { changePassword } from "@/actions/profile";
import Alert from "@/components/ui/Alert";
import PasswordField from "@/components/ui/PasswordField";
import SubmitButton from "@/components/ui/SubmitButton";

const FIELDS = ["currentPassword", "password", "rePassword"];

export default function PasswordForm() {
  const [{ error, field, isSaved }, formAction] = useActionState(changePassword, {});
  const getError = (key) => (field === key ? error : undefined);

  return (
    <form action={formAction} className="space-y-5">
      <PasswordField
        label="Current Password"
        name="currentPassword"
        icon={faLock}
        autoComplete="current-password"
        error={getError("currentPassword")}
      />
      <PasswordField
        label="New Password"
        name="password"
        icon={faLock}
        autoComplete="new-password"
        minLength={6}
        hint="At least 6 characters. Letters, numbers and symbols make it stronger."
        error={getError("password")}
      />
      <PasswordField
        label="Confirm New Password"
        name="rePassword"
        icon={faLock}
        autoComplete="new-password"
        error={getError("rePassword")}
      />
      {error && !FIELDS.includes(field) && <Alert>{error}</Alert>}
      {isSaved && <Alert type="success">Your password was changed.</Alert>}
      <SubmitButton>Change Password</SubmitButton>
    </form>
  );
}
