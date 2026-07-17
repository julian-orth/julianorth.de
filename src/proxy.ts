import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { buildLocalizedPath, getPathLocale } from "./i18n/routing";

const DEFAULT_LOCALE = "de";

export function proxy(request: NextRequest) {
  const { nextUrl } = request;
  const { pathname } = nextUrl;

  // Skip Next internals and static files.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const pathLocale = getPathLocale(pathname);

  // Canonicalize German URLs to the unprefixed variant.
  if (pathLocale === "de") {
    const destination = new URL(
      buildLocalizedPath("de", pathname),
      request.url,
    );
    destination.search = nextUrl.search;
    return NextResponse.redirect(destination, 308);
  }

  // Keep English URLs prefixed with /en.
  if (pathLocale === "en") {
    return NextResponse.next();
  }

  // Internally resolve unprefixed URLs to the default locale route.
  const destination = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;

  return NextResponse.rewrite(new URL(destination, request.url));
}

export const config = {
  matcher: ["/((?!_next|api|static).*)"],
};
