import { NextRequest, NextResponse } from "next/server"

const portfolioCase = "https://www.adrianoliver.dev/projects/lukess-home"
const retiredStoreHosts = new Set([
  "store.adrianoliver.dev",
  "lukess-home.vercel.app",
])

export function proxy(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host")
  const hostname = (forwardedHost ?? request.nextUrl.hostname)
    .split(",")[0]
    .trim()
    .replace(/:\d+$/, "")
    .toLowerCase()

  if (retiredStoreHosts.has(hostname)) {
    return NextResponse.redirect(portfolioCase, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/:path*",
}

