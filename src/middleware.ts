import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname } = request.nextUrl;

  // Agar login ho aur /login khole to dashboard bhej do
  if (pathname === "/login" && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Protected routes
  const protectedRoutes = [
    "/dashboard",
    "/providers",
    "/tenants",
    "/settings",
  ];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Login nahi hai to login page par bhejo
  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/providers/:path*",
    "/tenants/:path*",
    "/settings/:path*",
    "/login",
  ],
};