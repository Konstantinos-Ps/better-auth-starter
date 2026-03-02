import { type NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { ratelimit } from "@/lib/redis";

export async function proxy(request: NextRequest) {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  const realIp = (await headers()).get("x-real-ip");
  const ip = forwardedFor?.split(",")[0] || realIp || "127.0.0.1";

  const { success } = await ratelimit.limit(ip);

  return success
    ? NextResponse.next()
    : NextResponse.redirect(new URL("/blocked", request.url));
}

export const config = {
  matcher: ["/api/accept-invitation/:path*"],
};
