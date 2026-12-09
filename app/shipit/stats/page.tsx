import type { Metadata } from "next";
import { Section } from "@/components/Section";
import { MODES, MODE_LABELS, readStats, storeConfigured, type ModeStats, type Stats } from "@/lib/shipitStats";

// Private Ship It! engagement stats. middleware.ts only serves this page to a
// browser that opened /shipit/stats?key=<SHIPIT_STATS_KEY> once.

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
      <H2>{m.label} Mode</H2>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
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

function Body({ s }: { s: Stats }) {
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
        This site, or a copy uploaded to itch.io or Newgrounds (those post their events here). Counted since the game started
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

      {s.modes.map((m) => (
        <ModeSection key={m.mode} m={m} concepts={m.mode === "startup" ? s.concepts : undefined} />
      ))}

      <H2>Maker links and sharing</H2>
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

      <H2>Last 14 days (UTC)</H2>
      <div className="overflow-x-auto">
        <table className="mt-4 w-full text-sm tabular-nums">
          <thead>
            <tr className="border-b border-gray-200 text-left text-gray-500">
              <th className="py-2 font-medium">Day</th>
              <th className="py-2 text-right font-medium">Players</th>
              <th className="py-2 text-right font-medium">Sessions</th>
              <th className="py-2 text-right font-medium">Minutes</th>
              {MODES.map((m) => (
                <th key={m} className="py-2 text-right font-medium">
                  New {MODE_LABELS[m].toLowerCase()}
                </th>
              ))}
              {MODES.map((m) => (
                <th key={`${m}-min`} className="py-2 text-right font-medium">
                  {MODE_LABELS[m]} min
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.days.map((d) => (
              <tr key={d.date} className="border-b border-gray-100">
                <td className="py-2 text-gray-700">{d.date}</td>
                <td className="py-2 text-right">{d.players}</td>
                <td className="py-2 text-right">{d.sessions}</td>
                <td className="py-2 text-right">{d.minutes}</td>
                {MODES.map((m) => (
                  <td key={m} className="py-2 text-right">
                    {d.newGames[m]}
                  </td>
                ))}
                {MODES.map((m) => (
                  <td key={`${m}-min`} className="py-2 text-right">
                    {d.modeMinutes[m]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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

export default async function ShipItStats() {
  let stats: Stats | null = null;
  let error: string | null = null;
  if (storeConfigured) {
    try {
      stats = await readStats();
    } catch (err) {
      error = err instanceof Error ? err.message : String(err);
    }
  }

  return (
    <Section className="pt-32">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-gray-900">Ship It! stats</h1>
        <p className="mt-2 text-gray-600">
          Play time and progress from the beta at /shipit, split by Agency and Startup Mode. Page views and visitors
          (including the password page) are in Vercel Analytics. Sessions with test mode on aren&apos;t counted.
        </p>
        <div className="mt-10">
          {!storeConfigured && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
              No Upstash Redis store is connected yet, so nothing is being recorded. Add one from the Vercel project&apos;s
              Storage tab, then redeploy.
            </p>
          )}
          {error && (
            <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">Couldn&apos;t read the stats: {error}</p>
          )}
          {stats && <Body s={stats} />}
        </div>
      </div>
    </Section>
  );
}
