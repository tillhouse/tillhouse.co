import type { Metadata } from "next";
import { Section } from "@/components/Section";
import Link from "next/link";
import { presetsFor, readRange, seriesFor, utmLabel, type Range } from "@/lib/shipitMetrics";
import {
  FIND_GROUPS,
  MODE_LABELS,
  readFinds,
  readHistory,
  readStats,
  readUtm,
  storeConfigured,
  type FindStats,
  type ModeStats,
  type Stats,
  type UtmStats,
} from "@/lib/shipitStats";
import { OTHER } from "@/lib/shipitUtm";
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

      <Checklist m={m} />
    </>
  );
}

function Checklist({ m }: { m: ModeStats }) {
  const c = m.checklist;
  const shown = c.nudges.reduce((a, x) => a + x.count, 0);
  const chart = (kind: string, ids: { id: string }[]) => (
    <Link href={`/shipit/stats?tab=trends&metrics=${ids.map((x) => `ck_${kind}_${m.mode}_${x.id}`).join(",")}`} className="text-sm font-medium text-accent hover:underline">
      Chart these over time
    </Link>
  );
  return (
    <>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-semibold text-gray-900">Garage checklist</h3>
        {chart("step", c.steps)}
      </div>
      <Note>
        Games that ticked each step, as a share of the {c.newGames} new {m.label.toLowerCase()} games{c.since ? ` since ${c.since}, when this was first counted` : ""}. Only a
        player&apos;s first game in a mode has the checklist, and older builds have none, so the true share is higher.
      </Note>
      <div className="mt-3">
        {c.steps.map((x) => (
          <Bar key={x.id} label={x.label} count={x.count} of={c.newGames} />
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-semibold text-gray-900">Nudges shown</h3>
        {chart("nudge", c.nudges)}
      </div>
      <Note>Times each tip pointed at the control to use next (at most twice per tip in a game), as a share of the {shown} shown.</Note>
      <div className="mt-3">
        {c.nudges.map((x) => (
          <Bar key={x.id} label={x.label} count={x.count} of={shown} />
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
      <h3 className="mt-10 text-lg font-bold text-gray-900">Shared cards</h3>
      <Note>
        Newspaper and incident cards with a Share button, most-sent first. Shown counts once per visit. Sent is X, Threads, LinkedIn, Copy and the
        phone&apos;s share sheet together; rank lines by sent per shown.
      </Note>
      {s.cards.length === 0 ? (
        <p className="mt-3 text-sm text-gray-500">No shareable cards shown yet.</p>
      ) : (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums">
            <thead className="text-gray-500">
              <tr>
                <th className="py-1 pr-3 font-medium">Card</th>
                <th className="py-1 pr-3 font-medium">Shown</th>
                <th className="py-1 pr-3 font-medium">Share</th>
                <th className="py-1 pr-3 font-medium">Sent</th>
                <th className="py-1 pr-3 font-medium">Sent / shown</th>
                <th className="py-1 font-medium">X · Threads · LinkedIn · Copy · Sheet</th>
              </tr>
            </thead>
            <tbody className="text-gray-900">
              {s.cards.map((c) => (
                <tr key={c.id} className="border-t border-gray-100">
                  <td className="py-1 pr-3">
                    <div className="font-medium">{c.headline}</div>
                    <div className="text-xs text-gray-500">
                      {c.id} · {c.mode}
                    </div>
                  </td>
                  <td className="py-1 pr-3">{c.counts.seen}</td>
                  <td className="py-1 pr-3">{c.counts.share}</td>
                  <td className="py-1 pr-3">{c.sent}</td>
                  <td className="py-1 pr-3">{pct(c.sent, c.counts.seen)}</td>
                  <td className="py-1 text-gray-600">
                    {c.counts.x} · {c.counts.threads} · {c.counts.linkedin} · {c.counts.copy} · {c.counts.native}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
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

const pill = (on: boolean) =>
  `rounded-full border px-3 py-1 text-sm ${on ? "border-accent bg-accent text-white" : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"}`;

/** 7 / 30 / 90 days or custom dates, as plain links and a GET form (the page reloads, like Trends). */
function RangePicker({ tab, range }: { tab: string; range: Range }) {
  const from = range.dates[0];
  const to = range.dates[range.dates.length - 1];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {[7, 30, 90].map((d) => (
        <Link key={d} href={`/shipit/stats?tab=${tab}&days=${d}`} scroll={false} prefetch={false} className={pill(range.days === d)} aria-current={range.days === d ? "true" : undefined}>
          {d} days
        </Link>
      ))}
      <form action="/shipit/stats" method="get" className="flex flex-wrap items-center gap-2 text-sm text-gray-700 sm:ml-2">
        <input type="hidden" name="tab" value={tab} />
        <input type="date" name="from" aria-label="From" defaultValue={from} min={range.min} max={range.today} required className="rounded border border-gray-300 bg-white px-2 py-1" />
        <span>to</span>
        <input type="date" name="to" aria-label="To" defaultValue={to} min={range.min} max={range.today} required className="rounded border border-gray-300 bg-white px-2 py-1" />
        <button type="submit" className={pill(range.days === null)}>
          Use these dates
        </button>
      </form>
    </div>
  );
}

function Num({ n, of }: { n: number; of?: number }) {
  return (
    <td className="py-1.5 pl-3 text-right tabular-nums text-gray-900">
      {n}
      {of !== undefined && <span className="text-gray-500"> ({pct(n, of)})</span>}
    </td>
  );
}

function SourceTable({ children, first }: { children: React.ReactNode; first: string }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[36rem] text-sm">
        <thead>
          <tr className="border-b border-gray-200 text-left text-gray-500">
            <th className="py-1.5 pr-3 font-medium">{first}</th>
            <th className="py-1.5 pl-3 text-right font-medium">Visits</th>
            <th className="py-1.5 pl-3 text-right font-medium">Players</th>
            <th className="py-1.5 pl-3 text-right font-medium">First-touch players</th>
            <th className="py-1.5 pl-3 text-right font-medium">Picked a mode</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">{children}</tbody>
      </table>
    </div>
  );
}

function Sources({ u, range }: { u: UtmStats; range: Range }) {
  const source = u.keys.find((k) => k.key === "utm_source");
  const rest = u.keys.filter((k) => k.key !== "utm_source");
  const trends = range.days ? `days=${range.days}` : `from=${range.dates[0]}&to=${range.dates[range.dates.length - 1]}`;
  return (
    <>
      <RangePicker tab="sources" range={range} />
      <p className="mt-4 text-sm text-gray-500">
        Visits that arrived on a link tagged with utm_* parameters (like ?utm_source=lenny), on this site only: copies on itch.io and other game sites run in a
        frame without the tags, so they count as untagged. <strong className="font-medium text-gray-700">Visits</strong> are sessions that arrived with the
        tag; <strong className="font-medium text-gray-700">players</strong> are the unique browsers among them; <strong className="font-medium text-gray-700">first-touch players</strong>{" "}
        played in these dates and first arrived with this tag, on any visit since; <strong className="font-medium text-gray-700">picked a mode</strong> is the
        share of visits that started or continued a game.
        {u.since ? ` Recorded since ${u.since}.` : " Nothing recorded yet."}
      </p>

      <H2>utm_source</H2>
      <SourceTable first="Source">
        {(source?.rows ?? []).map((r) => (
          <tr key={r.value}>
            <td className="max-w-[16rem] truncate py-1.5 pr-3 text-gray-700">{utmLabel(r.value)}</td>
            <Num n={r.visits} />
            <Num n={r.players} />
            <Num n={r.firstTouch} />
            <Num n={r.picked} of={r.visits} />
          </tr>
        ))}
        {u.untagged && (
          <tr>
            <td className="py-1.5 pr-3 italic text-gray-500">untagged</td>
            <Num n={u.untagged.visits} />
            <Num n={u.untagged.players} />
            <td className="py-1.5 pl-3 text-right text-gray-400">–</td>
            <Num n={u.untagged.picked} of={u.untagged.visits} />
          </tr>
        )}
      </SourceTable>
      {u.untagged && (
        <Note>
          Untagged: all sessions minus tagged ones, from {u.since} on ({u.untagged.sessions} sessions in all). Includes old game builds and itch.io.
        </Note>
      )}
      {(source?.rows.length ?? 0) > 0 && (
        <p className="mt-2 text-sm">
          <Link href={`/shipit/stats?tab=trends&${trends}&metrics=${source!.rows.slice(0, 6).map((r) => `v:utm_source=${r.value}`).join(",")}`} className="font-medium text-accent hover:underline">
            Chart the top sources over time
          </Link>
        </p>
      )}

      {rest.map((k) => (
        <section key={k.key}>
          <H2>{k.key === OTHER ? "Other keys (over the cap)" : k.key}</H2>
          <SourceTable first="Value">
            {k.rows.map((r) => (
              <tr key={r.value}>
                <td className="max-w-[16rem] truncate py-1.5 pr-3 text-gray-700">{utmLabel(r.value)}</td>
                <Num n={r.visits} />
                <Num n={r.players} />
                <Num n={r.firstTouch} />
                <Num n={r.picked} of={r.visits} />
              </tr>
            ))}
          </SourceTable>
        </section>
      ))}
    </>
  );
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "trends", label: "Trends" },
  { id: "sources", label: "Sources" },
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
    const initial = asked === undefined ? presetsFor(series)[0].metrics : Array.from(new Set(asked.split(","))).filter((id) => known.has(id));
    return <Trends series={series} presets={presetsFor(series)} range={range} initial={initial} />;
  }
  if (tab === "sources") {
    const range = readRange({ days: one("days"), from: one("from"), to: one("to") });
    return <Sources u={await readUtm(range.dates)} range={range} />;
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
