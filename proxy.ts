import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Redirects requests containing a `category` query parameter (e.g.
 * `/food-sandwiches?category=burgers`) to the clean canonical path with a
 * permanent 301 status so parameterized URLs are not indexed or served.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.has("category")) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("category");
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/food-sandwiches",
    "/food-sandwiches/:path*",
    "/menu",
    "/menu/:path*",
  ],
};
