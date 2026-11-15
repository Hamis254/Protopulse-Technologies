import { NextResponse } from "next/server";

// Hides the admin area. The real admin lives in app/admin, but it is only reachable
// at /<ADMIN_PATH>. Visiting /admin directly shows the normal 404 page.
const isAdminPath = (p) => p === "/admin" || p.startsWith("/admin/");

export function middleware(request) {
  const { pathname } = request.nextUrl;
  const secret = (process.env.ADMIN_PATH || "").replace(/^\/+|\/+$/g, "");
  const dev = process.env.NODE_ENV !== "production";

  // No secret path set: in dev /admin works, in production the admin is switched off.
  if (!secret) {
    if (isAdminPath(pathname) && !dev) {
      return NextResponse.rewrite(new URL("/__not_found__", request.url));
    }
    return NextResponse.next();
  }

  // Secret path set: /admin itself is a 404, /<secret> is rewritten to the admin.
  if (isAdminPath(pathname)) {
    return NextResponse.rewrite(new URL("/__not_found__", request.url));
  }
  if (pathname === `/${secret}` || pathname.startsWith(`/${secret}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin" + pathname.slice(secret.length + 1);
    const res = NextResponse.rewrite(url);
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/|favicon|icon|.*\\..*).*)"],
};
