import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    if (path.startsWith("/dashboard/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (path.startsWith("/dashboard/perawat") && token?.role !== "PERAWAT") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    if (path.startsWith("/dashboard/teknisi") && token?.role !== "TEKNISI") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/tickets/:path*", "/analytics/:path*"],
};
