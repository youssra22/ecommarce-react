import { NextResponse } from "next/server";
import { TOKEN_COOKIE, decodeToken } from "@/lib/token";

const GUEST_PAGES = ["/login", "/signup", "/forget-password"];

export function proxy(request) {
  const { pathname, search, searchParams } = request.nextUrl;
  const isSignedIn = decodeToken(request.cookies.get(TOKEN_COOKIE)?.value) !== null;

  if (!GUEST_PAGES.includes(pathname)) {
    if (isSignedIn) return NextResponse.next();
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  if (searchParams.has("expired") && request.method === "GET") {
    const response = NextResponse.next();
    response.cookies.delete(TOKEN_COOKIE);
    return response;
  }

  return isSignedIn
    ? NextResponse.redirect(new URL("/", request.url))
    : NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/signup",
    "/forget-password",
    "/profile/:path*",
    "/cart",
    "/wishlist",
    "/checkout",
    "/allorders",
  ],
};
