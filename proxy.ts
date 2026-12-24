import { NextRequest, NextResponse } from "next/server"

const portfolioCase = "https://www.adrianoliver.dev/projects/lukess-home"
const retiredStoreHosts = new Set([
  "store.adrianoliver.dev",
  "lukess-home.vercel.app",
])

export function proxy(request: NextRequest) {
  if (retiredStoreHosts.has(request.nextUrl.hostname.toLowerCase())) {
    return NextResponse.redirect(portfolioCase, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: "/:path*",
}

