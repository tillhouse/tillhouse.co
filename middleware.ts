import { NextRequest, NextResponse } from "next/server";

// Ship It! (/shipit, a static build in public/shipit) is public: anyone can play.
// This middleware only handles what's left from the private beta:
//
// - /shipit/stats is for the owner only: open /shipit/stats?key=<SHIPIT_STATS_KEY>
//   once and a cookie keeps you in. Anyone else gets a 404. The same goes for
//   everything under it (/shipit/stats/exclude).
// - Old beta links still work: /shipit/unlock and invite links (/shipit?key=...)
//   redirect to the game, so the old password doesn't stay in people's address bars.
//
// /shipit/api/event (play-time tracking) isn't matched here: it was always open,
// because copies of the game on itch.io, Newgrounds and Game Jolt post their events too.

const NOINDEX = { "X-Robots-Tag": "noindex, nofollow" };
const STATS = "/shipit/stats";
const STATS_COOKIE = "shipit_stats";

async function hash(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`shipit:${value}`),
  );
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  if (pathname === STATS || pathname.startsWith(`${STATS}/`)) return statsGate(req);

  // Beta leftovers: the password page and invite links go to the game.
  // 303, so a password form still open from the beta lands there with a GET.
  if (pathname === "/shipit/unlock" || searchParams.has("key")) {
    return NextResponse.redirect(new URL("/shipit", req.url), 303);
  }
  return NextResponse.next();
}

async function statsGate(req: NextRequest) {
  const statsKey = process.env.SHIPIT_STATS_KEY;
  const notFound = () => new NextResponse("Not found", { status: 404, headers: NOINDEX });
  if (!statsKey) return notFound();
  const token = await hash(`stats:${statsKey}`);
  if (req.cookies.get(STATS_COOKIE)?.value === token) {
    return NextResponse.next({ headers: NOINDEX });
  }
  const key = req.nextUrl.searchParams.get("key");
  if (key !== null && (await hash(`stats:${key}`)) === token) {
    const res = NextResponse.redirect(new URL(STATS, req.url), 303);
    res.cookies.set(STATS_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: STATS,
      maxAge: 60 * 60 * 24 * 365,
    });
    return res;
  }
  return notFound();
}

export const config = {
  matcher: ["/shipit", "/shipit/unlock", "/shipit/stats", "/shipit/stats/:path*"],
};
