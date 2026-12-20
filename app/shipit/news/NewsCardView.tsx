import type { ResolvedCard } from "@/lib/shipitNews";

// The game's newspaper card, straight, with no actions. Inline styles only, so
// the same markup renders on the page and in the og image (satori).

export const C = {
  ink: "#1a1423",
  navyDk: "#1b2a4a",
  navy: "#2e4a7d",
  white: "#fff8ec",
  cream: "#f2e2c4",
  wood: "#8a5a3b",
  grayDk: "#4a4a5c",
  amber: "#f4b942",
  yellow: "#fbe27a",
};

export interface CardFonts {
  px: string;
  body: string;
}

/** The page draws it fluid; the og image at 960 px wide (`image`). */
export function NewsCardView({ card, fonts, image = false }: { card: ResolvedCard; fonts: CardFonts; image?: boolean }) {
  const big = card.kind === "milestone";
  const headline = image ? (big ? 84 : 70) : big ? 44 : 38;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: image ? 960 : "100%",
        padding: image ? "34px 52px 40px" : "20px 24px 26px",
        background: C.white,
        color: C.ink,
        textAlign: "center",
        border: `4px solid ${C.ink}`,
        // satori rejects an undefined style value, so the page-only shadow is spread in.
        ...(image ? {} : { boxShadow: `inset 0 0 0 6px ${C.white}, inset 0 0 0 8px ${C.ink}, 8px 8px 0 0 rgba(26, 20, 35, 0.7)` }),
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          width: "100%",
          paddingBottom: 6,
          // satori has no double borders: the image gets a solid rule.
          borderBottom: image ? `5px solid ${C.ink}` : `4px double ${C.ink}`,
          fontFamily: fonts.px,
          fontSize: image ? 28 : 22,
          letterSpacing: 1,
        }}
      >
        <span>{card.paper}</span>
        <span style={{ fontSize: image ? 28 : 15, color: C.grayDk }}>{card.week ? `Week ${card.week}` : "Extra! Extra!"}</span>
      </div>
      <div
        style={{
          margin: image ? "26px 0 14px" : "16px 0 10px",
          fontFamily: fonts.px,
          fontSize: headline,
          lineHeight: 1.02,
          letterSpacing: 1,
        }}
      >
        {card.headline}
      </div>
      <div style={{ fontFamily: fonts.body, fontSize: image ? 30 : 18, lineHeight: 1.35, margin: "0 8px" }}>{card.body}</div>
    </div>
  );
}
