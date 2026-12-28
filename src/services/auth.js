import { apiRequest } from "./api";

export function signIn({ email, password }) {
  return apiRequest("/api/v1/auth/signin", {
    method: "POST",
    body: { email, password },
  });
}

export function signUp({ name, email, password, rePassword, phone }) {
  return apiRequest("/api/v1/auth/signup", {
    method: "POST",
    body: { name, email, password, rePassword, phone },
  });
}

export function sendResetCode(email) {
  return apiRequest("/api/v1/auth/forgotPasswords", {
    method: "POST",
    body: { email },
  });
}

export function verifyResetCode(resetCode) {
  return apiRequest("/api/v1/auth/verifyResetCode", {
    method: "POST",
    body: { resetCode },
  });
}

export function resetPassword(email, newPassword) {
  return apiRequest("/api/v1/auth/resetPassword", {
    method: "PUT",
    body: { email, newPassword },
  });
}

export function verifyToken(token) {
  return apiRequest("/api/v1/auth/verifyToken", { token });
}

export function changePassword(token, { currentPassword, password, rePassword }) {
  return apiRequest("/api/v1/users/changeMyPassword", {
    method: "PUT",
    token,
    body: { currentPassword, password, rePassword },
  });
}
