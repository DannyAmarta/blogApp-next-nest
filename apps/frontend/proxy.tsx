import { NextResponse } from "next/server";
import type { NextProxy } from "next/server";
import { getSession } from "./lib/session.server";

export const proxy: NextProxy = async (request) => {
  const session = await getSession();

  if (!session?.user) {
    return NextResponse.redirect(new URL("/auth/sigin", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: ["/user/:path*"], // MUST start with /
};