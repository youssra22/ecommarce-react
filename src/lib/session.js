import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { verifyToken } from "@/services/auth";
import { TOKEN_COOKIE, decodeToken } from "./token";

export async function getToken() {
  await connection();
  const cookieStore = await cookies();
  return cookieStore.get(TOKEN_COOKIE)?.value;
}

export async function getUser() {
  return decodeToken(await getToken());
}

export async function requireUser(path) {
  const token = await getToken();
  const user = decodeToken(token);
  const next = encodeURIComponent(path);
  if (!user) redirect(`/login?next=${next}`);

  try {
    await verifyToken(token);
  } catch (error) {
    if (error.status === 401) redirect(`/login?expired=1&next=${next}`);
    throw error;
  }
  return user;
}

export async function saveToken(token, keepSignedIn) {
  const cookieStore = await cookies();
  cookieStore.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: keepSignedIn ? decodeToken(token)?.expires : undefined,
  });
}

export async function deleteToken() {
  const cookieStore = await cookies();
  cookieStore.delete(TOKEN_COOKIE);
}

export async function toActionError({ status, message, field }) {
  if (status !== 401) return { error: message, field };
  await deleteToken();
  return { error: "Your session has ended. Please sign in again." };
}
