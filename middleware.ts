import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALES = ["de", "en"];

export function middleware(request: NextRequest) {
  const { nextUrl } = request;
  const { pathname } = nextUrl;

  // skip next internals and static files
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // if the path already starts with a locale, do nothing
  const firstSegment = pathname.split("/")[1];
  if (LOCALES.includes(firstSegment)) {
    return NextResponse.next();
  }

  // rewrite root and other non-locale paths to the default locale (de)
  const destination = `/de${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(new URL(destination, request.url));
}

export const config = {
  matcher: ["/((?!_next|api|static).*)"],
};
