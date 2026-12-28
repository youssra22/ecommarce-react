"use server";

import { redirect } from "next/navigation";
import { deleteToken, getToken, saveToken } from "@/lib/session";
import * as auth from "@/services/auth";

export async function changePassword(previousState, formData) {
  const { currentPassword, password, rePassword } = Object.fromEntries(formData);
  if (password !== rePassword) {
    return { error: "Passwords do not match", field: "rePassword" };
  }

  let token;
  try {
    ({ token } = await auth.changePassword(await getToken(), {
      currentPassword,
      password,
      rePassword,
    }));
  } catch (error) {
    return { error: error.message, field: error.field };
  }

  if (token) {
    await saveToken(token, false);
    return { isSaved: true };
  }
  await deleteToken();
  redirect("/login?message=reset");
}
