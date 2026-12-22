import { NextRequest, NextResponse } from "next/server";
import { isPlayerId, setExcluded, storeConfigured } from "@/lib/shipitStats";

// "Don't count me" on the Ship It! stats page: { pid, on }. Owner only: middleware.ts
// answers 404 to anyone without the stats cookie, for this address as for the page.

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { pid?: unknown; on?: unknown } | null;
  if (!body || !isPlayerId(body.pid) || typeof body.on !== "boolean") return new NextResponse(null, { status: 400 });
  if (!storeConfigured) return new NextResponse(null, { status: 503 });
  await setExcluded(body.pid, body.on);
  return new NextResponse(null, { status: 204 });
}
