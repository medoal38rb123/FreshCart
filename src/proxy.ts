import NextAuth from "next-auth";
import { NextResponse } from "next/server";
import { authConfig } from "../authjs";

const { auth } = NextAuth(authConfig);

export default auth((request) => {
  if (request.auth?.user?.backendToken) return NextResponse.next();

  const signInUrl = new URL("/signin", request.url);
  signInUrl.searchParams.set(
    "callbackUrl",
    `${request.nextUrl.pathname}${request.nextUrl.search}`,
  );
  return NextResponse.redirect(signInUrl);
});

export const config = {
  matcher: ["/cart", "/cart/:path*", "/profile", "/profile/:path*"],
};
