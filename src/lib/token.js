export const TOKEN_COOKIE = "token";

export function decodeToken(token) {
  try {
    const payload = JSON.parse(Buffer.from(token.split(".")[1], "base64url"));
    const { id, name, exp } = payload;
    return exp * 1000 > Date.now() ? { id, name, expires: new Date(exp * 1000) } : null;
  } catch {
    return null;
  }
}

export function getSafePath(path) {
  return typeof path === "string" && /^\/(?![/\\])/.test(path) ? path : "/";
}
