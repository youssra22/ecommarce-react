"use server";

import { redirect } from "next/navigation";
import { deleteToken, saveToken } from "@/lib/session";
import { getSafePath } from "@/lib/token";
import * as auth from "@/services/auth";

function toError({ message, field }) {
  return { message, field };
}

const mismatch = { message: "Passwords do not match", field: "rePassword" };

export async function signIn(previousState, formData) {
  const { email, password, keepSignedIn, next } = Object.fromEntries(formData);

  try {
    const { token } = await auth.signIn({ email, password });
    await saveToken(token, keepSignedIn === "on");
  } catch (error) {
    return { error: toError(error), values: { email, keepSignedIn } };
  }
  redirect(getSafePath(next));
}

export async function signUp(previousState, formData) {
  const { name, email, password, rePassword, phone } = Object.fromEntries(formData);
  const values = { name, email, phone };

  if (password !== rePassword) return { error: mismatch, values };

  try {
    await auth.signUp({ name, email, password, rePassword, phone });
  } catch (error) {
    return { error: toError(error), values };
  }
  redirect("/login?message=registered");
}

export async function resetPassword(state, formData) {
  const { step } = state;
  const { intent, code, password, rePassword } = Object.fromEntries(formData);
  const email = step === "email" ? formData.get("email") : state.email;

  if (intent === "restart") return { step: "email", email };
  if (step === "password" && password !== rePassword) {
    return { step, email, error: mismatch };
  }

  try {
    if (step === "email" || intent === "resend") {
      await auth.sendResetCode(email);
      return { step: "code", email };
    }
    if (step === "code") {
      await auth.verifyResetCode(code.trim());
      return { step: "password", email };
    }
    await auth.resetPassword(email, password);
  } catch (error) {
    return { step, email, error: toError(error) };
  }
  redirect("/login?message=reset");
}

export async function signOut() {
  await deleteToken();
  redirect("/");
}
