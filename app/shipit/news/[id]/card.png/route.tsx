import { ImageResponse } from "next/og";
import { resolveCard } from "@/lib/shipitNews";
import { NEWS } from "@/lib/shipitNewsData";
import { C, NewsCardView } from "../../NewsCardView";

// The share card as a 1200×630 PNG: the page's og:image, and the picture the
// game attaches when a phone shares the card. Same id and query as the page.
export const runtime = "edge";

// Literal URLs, so the bundler ships the font files with the route.
const load = (u: URL) => fetch(u).then((r) => r.arrayBuffer());

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const q = new URL(req.url).searchParams;
  const r = resolveCard(NEWS, decodeURIComponent(params.id), { n: q.get("n") ?? undefined, l: q.get("l") ?? undefined, w: q.get("w") ?? undefined });
  const [px, body, logo] = await Promise.all([
    load(new URL("../../fonts/jersey-10-latin-400-normal.woff", import.meta.url)),
    load(new URL("../../fonts/space-grotesk-latin-500-normal.woff", import.meta.url)),
    load(new URL("../../fonts/pixelify-sans-latin-600-normal.woff", import.meta.url)),
  ]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 1200, height: 630, background: C.navyDk }}>
        <NewsCardView card={r} fonts={{ px: "Jersey", body: "Grotesk" }} image />
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 22, color: C.white, fontFamily: "Grotesk", fontSize: 26 }}>
          <span>Play free at tillhouse.co/shipit</span>
          <span style={{ fontFamily: "Logo", fontSize: 38, color: C.amber }}>Ship It!</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Jersey", data: px, weight: 400, style: "normal" },
        { name: "Grotesk", data: body, weight: 500, style: "normal" },
        { name: "Logo", data: logo, weight: 600, style: "normal" },
      ],
      // Cached per id, name, lead and week (the whole URL).
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" },
    },
  );
}
