import type { Metadata } from "next";
import localFont from "next/font/local";
import { cardQuery, resolveCard } from "@/lib/shipitNews";
import { NEWS } from "@/lib/shipitNewsData";
import { C, NewsCardView } from "../NewsCardView";

// A shared Ship It! front page (ship-it design spec §5.9). The game links here
// with ?n=<name>&l=<lead id>&w=<week>; everything shown is rebuilt from the
// card id and the catalog, never taken as text from the link (except the
// cleaned name).

const px = localFont({ src: "../fonts/jersey-10-latin-400-normal.woff", display: "swap" });
const body = localFont({ src: "../fonts/space-grotesk-latin-500-normal.woff", display: "swap" });
const logo = localFont({ src: "../fonts/pixelify-sans-latin-600-normal.woff", display: "swap" });

type Props = { params: { id: string }; searchParams: Record<string, string | string[] | undefined> };

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

function card({ params, searchParams }: Props) {
  const id = decodeURIComponent(params.id);
  const q = { n: one(searchParams.n), l: one(searchParams.l), w: one(searchParams.w) };
  return { r: resolveCard(NEWS, id, q), lead: q.l };
}

export function generateMetadata(props: Props): Metadata {
  const { r, lead } = card(props);
  const title = `${r.headline} | Ship It!`;
  const description = "A free 16-bit startup sim. Play it in your browser: no download, no sign-up.";
  const image = `/shipit/news/${encodeURIComponent(r.id)}/card.png${cardQuery(r, lead)}`;
  return {
    title,
    description,
    // Shared links are many and near-identical: keep them out of search.
    robots: { index: false, follow: true },
    openGraph: { title: r.headline, description, type: "article", images: [{ url: image, width: 1200, height: 630, alt: `${r.paper}: ${r.headline}` }] },
    twitter: { card: "summary_large_image", title: r.headline, description, images: [image] },
  };
}

export default function NewsPage(props: Props) {
  const { r } = card(props);
  const play = `/shipit?utm_source=share&utm_content=${encodeURIComponent(r.id)}`;
  const line =
    r.kind === "milestone"
      ? "Someone’s pixel startup made the paper. Ship features, find product-market fit, hire your first employee, try not to burn out."
      : "This happened to someone in Ship It!. It can happen to you.";
  return (
    // The site's nav is navy on the page background, so the dark panel starts below it.
    <div className="px-3 pb-16 pt-24 md:pt-32">
      <div
        style={{ background: C.navyDk, color: C.white }}
        className="mx-auto flex max-w-2xl flex-col items-center px-4 py-8 text-center sm:px-8 sm:py-10"
      >
        <a href="/shipit" className="flex flex-col items-center no-underline" style={{ color: C.white }}>
          <span className={logo.className} style={{ fontSize: 44, color: C.amber, lineHeight: 1 }}>
            Ship It!
          </span>
          <span className={body.className} style={{ fontSize: 15, opacity: 0.85 }}>
            a free 16-bit startup sim
          </span>
        </a>
        <p className={px.className} style={{ margin: "28px 0 12px", fontSize: 22, letterSpacing: 2, textTransform: "uppercase", color: C.yellow }}>
          {r.kicker}
        </p>
        <div className="w-full">
          <NewsCardView card={r} fonts={{ px: px.style.fontFamily, body: body.style.fontFamily }} />
        </div>
        <a
          href={play}
          className={`${px.className} mt-10 inline-flex items-center gap-3 no-underline`}
          style={{ background: C.amber, color: C.ink, padding: "12px 28px", fontSize: 30, boxShadow: `0 0 0 4px ${C.ink}, 6px 6px 0 4px rgba(0,0,0,0.5)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logos/Logo Files/Favicons/Favicon -Rocket_Transparent.png" alt="" width={28} height={28} style={{ imageRendering: "pixelated" }} />
          Play Ship It!
        </a>
        <p className={body.className} style={{ marginTop: 14, fontSize: 16 }}>
          Free, in your browser. No download, no sign-up.
        </p>
        <p className={body.className} style={{ marginTop: 6, fontSize: 16, opacity: 0.85 }}>
          {line}
        </p>
      </div>
    </div>
  );
}
