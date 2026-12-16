import type { Metadata } from "next";
import { Section } from "@/components/Section";
import Link from "next/link";
import { PRESETS, readRange, seriesFor } from "@/lib/shipitMetrics";
import { FIND_GROUPS, MODE_LABELS, readFinds, readHistory, readStats, storeConfigured, type FindStats, type ModeStats, type Stats } from "@/lib/shipitStats";
import { Trends } from "./Trends";

// Private Ship It! engagement stats. middleware.ts only serves this page to a
// browser that opened /shipit/stats?key=<SHIPIT_STATS_KEY> once. The tabs are
// ?tab=… on this one address, so the same check covers all of them.

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Ship It! stats",
  robots: { index: false, follow: false },
};

const pct = (n: number, of: number) => (of > 0 ? `${Math.round((n / of) * 100)}%` : "–");

function Tile({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="mt-1 text-3xl font-bold text-gray-900 tabular-nums">{value}</div>
      {note && <div className="mt-1 text-xs text-gray-500">{note}</div>}
    </div>
  );
}

function Bar({ label, count, of }: { label: string; count: number; of: number }) {
  const width = of > 0 ? Math.min(100, Math.max(count > 0 ? 1 : 0, (count / of) * 100)) : 0;
  return (
    <div className="grid grid-cols-[minmax(0,16rem)_1fr_5.5rem] items-center gap-3 py-1.5 text-sm">
      <div className="truncate text-gray-700">{label}</div>
      <div className="h-2.5 rounded bg-gray-100">
        <div className="h-2.5 rounded bg-accent" style={{ width: `${width}%` }} />
      </div>
      <div className="text-right tabular-nums text-gray-900">
        {count} <span className="text-gray-500">({pct(count, of)})</span>
      </div>
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 text-xl font-bold text-gray-900">{children}</h2>;
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-sm text-gray-500">{children}</p>;
}

function ModeSection({ m, concepts }: { m: ModeStats; concepts?: Stats["concepts"] }) {
  const avg = m.sessions > 0 ? (m.minutes / m.sessions).toFixed(1) : "0";
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Tile label="Players" value={String(m.players)} note="Unique browsers that played it" />
        <Tile label="New games" value={String(m.newGames)} note={`${m.continued} continued a saved game`} />
        <Tile label="Minutes played" value={String(m.minutes)} />
        <Tile label="Avg per session" value={`${avg} min`} note={`${m.sessions} sessions played it`} />
      </div>

      {concepts && (
        <>
          <h3 className="mt-8 font-semibold text-gray-900">Concepts picked</h3>
          <Note>New startups by concept, as a share of new startups.</Note>
          <div className="mt-3">
            {concepts.map((c) => (
              <Bar key={c.id} label={c.label} count={c.count} of={m.newGames} />
            ))}
          </div>
        </>
      )}

      <h3 className="mt-8 font-semibold text-gray-900">How far games got</h3>
      <Note>
        Games that reached each milestone, as a share of new {m.label.toLowerCase()} games. Saved games started before this
        was tracked can push a share past 100%.
      </Note>
      <div className="mt-3">
        {m.milestones.map((x) => (
          <Bar key={x.id} label={x.label} count={x.count} of={m.newGames} />
        ))}
      </div>
    </>
  );
}

function Overview({ s }: { s: Stats }) {
  const avg = s.sessions > 0 ? (s.minutes / s.sessions).toFixed(1) : "0";
  const modeMinutes = s.modes.reduce((a, m) => a + m.minutes, 0);
  const bounced = Math.max(0, s.sessionsV2 - s.picked);
  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Tile label="Players" value={String(s.players)} note="Unique browsers (approximate)" />
        <Tile label="Sessions" value={String(s.sessions)} note={`${s.resumed} had a saved game waiting`} />
        <Tile label="Minutes played" value={String(s.minutes)} note="Counted while the tab is visible" />
        <Tile label="Avg per session" value={`${avg} min`} />
      </div>

      <H2>Where people play</H2>
      <Note>
        This site, or a copy uploaded to itch.io, Newgrounds or Game Jolt (those post their events here). Counted since the game started
        reporting it; earlier sessions all count as this site.
      </Note>
      <div className="mt-4">
        {s.sources.map((x) => (
          <Bar key={x.id} label={`${x.label}: ${x.players} players, ${x.minutes} min`} count={x.sessions} of={s.sources.reduce((a, y) => a + y.sessions, 0)} />
        ))}
      </div>

      <H2>Which mode people play</H2>
      <Note>
        Sessions that picked each mode on the title screen (a session can play both), and where the play time went. Minutes
        on the title screen, or from builds before modes were tracked, aren&apos;t put down to either mode.
      </Note>
      <div className="mt-4">
        {s.modes.map((m) => (
          <Bar key={m.mode} label={`${m.label}: sessions`} count={m.sessions} of={s.picked} />
        ))}
        {s.modes.map((m) => (
          <Bar key={`${m.mode}-min`} label={`${m.label}: minutes`} count={m.minutes} of={modeMinutes} />
        ))}
        <Bar label="Left at the title screen" count={bounced} of={s.sessionsV2} />
      </div>

      <H2>How long sessions lasted</H2>
      <Note>Sessions that reached each mark, as a share of all sessions (both modes).</Note>
      <div className="mt-4">
        {s.reached.map((r) => (
          <Bar key={r.mark} label={`${r.mark}+ min`} count={r.sessions} of={s.sessions} />
        ))}
      </div>
    </>
  );
}

function Links({ s }: { s: Stats }) {
  return (
    <>
      <Note>
        Clicks on Share, the Ko-fi tip link and the links to Verdancy, AuthMonster, Moonfoot Labs and tillhouse.co, by where the game showed them. Shown as a
        share of all players. Outbound links also carry utm_source=shipit, so the product sites can see these visits too.
      </Note>
      {s.promo.map((sp) => (
        <div key={sp.spot} className="mt-4">
          <div className="text-sm font-semibold text-gray-900">{sp.label}</div>
          {sp.clicks.map((c) => (
            <Bar key={c.target} label={c.label} count={c.count} of={s.players} />
          ))}
        </div>
      ))}
    </>
  );
}

function Legacy({ s }: { s: Stats }) {
  return (
    <>
      {s.legacy.length > 0 && (
        <details className="mt-12">
          <summary className="cursor-pointer text-xl font-bold text-gray-900">Milestones before modes were tracked</summary>
          <Note>
            From builds that didn&apos;t say which mode a milestone came from. Startup milestones weren&apos;t recorded at
            all then, so these are almost all Agency games.
          </Note>
          <div className="mt-3">
            {s.legacy.map((x) => (
              <Bar key={x.id} label={x.label} count={x.count} of={s.players} />
            ))}
          </div>
        </details>
      )}
    </>
  );
}

function Discoveries({ f }: { f: FindStats }) {
  const of = (only?: "agency" | "startup") => f.eligible[only ?? "all"];
  return (
    <>
      <Note>
        How many players found each thing at least once, as a share of the {f.eligible.all} who have started a game since this
        was first tracked. Things that only exist in one mode are measured against that mode&apos;s players.
      </Note>
      {FIND_GROUPS.map((g) => (
        <section key={g.title} className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <h2 className="text-xl font-bold text-gray-900">{g.title}</h2>
            <Link
              href={`/shipit/stats?tab=trends&metrics=${g.finds.slice(0, 6).map((x) => `find_${x.id}`).join(",")}`}
              className="text-sm font-medium text-accent hover:underline"
            >
              {g.finds.length > 6 ? "Chart the first six over time" : "Chart these over time"}
            </Link>
          </div>
          <Note>{g.note}</Note>
          <div className="mt-3">
            {g.finds.map((x) => (
              <Bar key={x.id} label={x.only ? `${x.label} (${MODE_LABELS[x.only]})` : x.label} count={f.found[x.id].players} of={of(x.only)} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "trends", label: "Trends" },
  { id: "discoveries", label: "Easter eggs" },
  { id: "agency", label: "Agency" },
  { id: "startup", label: "Startup" },
  { id: "links", label: "Links and sharing" },
] as const;
type TabId = (typeof TABS)[number]["id"];

type Query = Record<string, string | string[] | undefined>;

async function TabBody({ tab, q }: { tab: TabId; q: Query }) {
  const one = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : undefined);
  if (tab === "trends") {
    const range = readRange({ days: one("days"), from: one("from"), to: one("to") });
    const history = await readHistory(range.dates);
    const series = seriesFor(history);
    const asked = one("metrics");
    const known = new Set(series.map((x) => x.id));
    const initial = asked === undefined ? PRESETS[0].metrics : Array.from(new Set(asked.split(","))).filter((id) => known.has(id));
    return <Trends series={series} presets={PRESETS} range={range} since={history.since} initial={initial} />;
  }
  if (tab === "discoveries") return <Discoveries f={await readFinds()} />;
  const s = await readStats();
  if (tab === "links") return <Links s={s} />;
  if (tab === "overview") return <Overview s={s} />;
  const m = s.modes.find((x) => x.mode === tab)!;
  return (
    <>
      <ModeSection m={m} concepts={tab === "startup" ? s.concepts : undefined} />
      {tab === "agency" && <Legacy s={s} />}
    </>
  );
}

export default async function ShipItStats({ searchParams }: { searchParams: Query }) {
  const tab: TabId = TABS.find((t) => t.id === searchParams.tab)?.id ?? "overview";
  let body: React.ReactNode = null;
  let error: string | null = null;
  if (storeConfigured) {
    try {
      body = await TabBody({ tab, q: searchParams });
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  }

  return (
    <Section className="pt-32">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900">Ship It! stats</h1>
        <p className="mt-2 text-gray-600">
          Play time and progress from /shipit. Page views and visitors are in Vercel Analytics. Play with test mode on isn&apos;t
          counted.
        </p>
        <nav aria-label="Stats" className="mt-8 flex gap-1 overflow-x-auto overflow-y-hidden border-b border-gray-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TABS.map((t) => (
            <Link
              key={t.id}
              href={t.id === "overview" ? "/shipit/stats" : `/shipit/stats?tab=${t.id}`}
              aria-current={t.id === tab ? "page" : undefined}
              scroll={false}
              prefetch={false}
              className={`whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium ${
                t.id === tab ? "border-accent text-accent" : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8">
          {!storeConfigured && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
              No Upstash Redis store is connected yet, so nothing is being recorded. Add one from the Vercel project&apos;s
              Storage tab, then redeploy.
            </p>
          )}
          {error && (
            <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">Couldn&apos;t read the stats: {error}</p>
          )}
          {body}
        </div>
      </div>
    </Section>
  );
}
