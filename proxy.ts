import { NextResponse, type NextRequest } from "next/server";

import { MERCHANT_SUBDOMAIN_ROUTE, merchantSubdomainRewrite } from "@/lib/share/subdomains";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  // This is an internal rewrite destination, not an additional public URL.
  if (pathname === MERCHANT_SUBDOMAIN_ROUTE || pathname.startsWith(`${MERCHANT_SUBDOMAIN_ROUTE}/`)) {
    return new NextResponse(null, { status: 404 });
  }
  const destination = merchantSubdomainRewrite(request.headers.get("host"), pathname);
  if (!destination) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = destination;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/", "/search/:path*", "/category/:path*", "/share/:kind/:id/:path*", "/merchant-site/:path*"],
};
