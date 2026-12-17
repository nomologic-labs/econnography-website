import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { IS_INDEXABLE, SITE_URL } from "@/lib/site";

export function middleware(request: NextRequest) {
  const requestHostname = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (!IS_INDEXABLE || !SITE_URL || requestHostname === SITE_URL.hostname) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.protocol = SITE_URL.protocol;
  destination.host = SITE_URL.host;
  destination.port = "";
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
