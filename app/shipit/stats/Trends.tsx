"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import type { Preset, Range, Series, Unit } from "@/lib/shipitMetrics";

// The Trends tab: pick what to chart and over which days. The page sends every
// metric for the range, so picking metrics is instant; changing the dates loads
// the page again. Both live in the URL, so a view can be bookmarked.

/** Checked for colorblind separation in this order. A metric keeps its color while it's on the chart. */
const COLORS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#008a17"];
const MAX = COLORS.length;

const UNITS: { unit: Unit; title: string }[] = [
  { unit: "count", title: "Per day" },
  { unit: "minutes", title: "Minutes per day" },
  { unit: "average", title: "Average minutes per session" },
  { unit: "percent", title: "Share of players, over the 7 days up to each day" },
];

type Picked = (string | null)[]; // metric id by color slot
type Line = Series & { color: string };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const short = (d: string) => `${MONTHS[Number(d.slice(5, 7)) - 1]} ${Number(d.slice(8))}`;
const fmt = (v: number | null, unit: Unit) => (v === null ? "–" : unit === "percent" ? `${Math.round(v)}%` : unit === "average" ? v.toFixed(1) : v.toLocaleString("en-US"));

function ticks(max: number, whole: boolean): number[] {
  const top = Math.max(max, whole ? 4 : 1);
  const rough = top / 4;
  const pow = 10 ** Math.floor(Math.log10(rough));
  let step = ([1, 2, 5, 10].find((s) => s * pow >= rough) ?? 10) * pow;
  if (whole) step = Math.max(1, Math.round(step));
  const out = [0];
  while (out[out.length - 1] < top) out.push(Number((out.length * step).toFixed(6)));
  return out;
}

function Chart({ title, dates, lines, unit, today }: { title: string; dates: string[]; lines: Line[]; unit: Unit; today: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const [at, setAt] = useState<number | null>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.max(260, e.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // A shorter range can leave the marker past the end.
  const hover = at !== null && at < dates.length ? at : null;

  const n = dates.length;
  const H = 280;
  const top = 12;
  const bottom = H - 28;
  const ys = ticks(Math.max(0, ...lines.flatMap((l) => l.values.map((v) => v ?? 0))), unit !== "average");
  const yMax = ys[ys.length - 1];
  const tick = (v: number) => v.toLocaleString("en-US") + (unit === "percent" ? "%" : "");
  const left = 12 + 7 * Math.max(...ys.map((y) => tick(y).length));
  const y = (v: number) => bottom - (v / yMax) * (bottom - top);

  // Name the lines at their right end when there's room and they end well apart; the list above the chart always does.
  const ends = lines.map((l) => ({ l, v: l.values[n - 1] })).filter((e): e is { l: Line; v: number } => e.v !== null);
  const endYs = ends.map((e) => y(e.v)).sort((a, b) => a - b);
  const named = width >= 640 && lines.length > 1 && lines.length <= 4 && ends.length === lines.length && endYs.every((v, i) => i === 0 || v - endYs[i - 1] >= 15);
  const right = width - (named ? 24 + 6.4 * Math.max(...lines.map((l) => l.label.length)) : 12);
  const x = (i: number) => (n === 1 ? (left + right) / 2 : left + (i / (n - 1)) * (right - left));

  const path = (vals: (number | null)[]) =>
    vals.map((v, i) => (v === null ? "" : `${i === 0 || vals[i - 1] === null ? "M" : "L"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`)).join("");
  // Dots when days are few, and for a day with no neighbors to draw a line to.
  const dot = (vals: (number | null)[], i: number) => vals[i] !== null && (n <= 14 || ((vals[i - 1] ?? null) === null && (vals[i + 1] ?? null) === null));

  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor((right - left) / 72))));
  const move = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setAt(Math.min(n - 1, Math.max(0, Math.round(((clientX - r.left - left) / (right - left || 1)) * (n - 1)))));
  };
  const key = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
    if (step) {
      e.preventDefault();
      setAt(Math.min(n - 1, Math.max(0, (hover ?? n - 1) + step)));
    } else if (e.key === "Escape") setAt(null);
  };

  return (
    <figure className="mt-6">
      <figcaption className="text-sm font-semibold text-gray-900">{title}</figcaption>
      <div
        ref={box}
        className="relative mt-2 outline-none focus-visible:ring-2 focus-visible:ring-accent"
        style={{ touchAction: "pan-y" }}
        tabIndex={0}
        role="group"
        aria-label={`${title}: ${lines.map((l) => l.label).join(", ")}, ${short(dates[0])} to ${short(dates[n - 1])}. Use the left and right arrow keys to read each day.`}
        onPointerMove={(e) => move(e.clientX)}
        onPointerDown={(e) => move(e.clientX)}
        onPointerLeave={() => setAt(null)}
        onKeyDown={key}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setAt((v) => v ?? n - 1)}
        onBlur={() => setAt(null)}
      >
        <svg width="100%" height={H} viewBox={`0 0 ${width} ${H}`} aria-hidden="true" className="block">
          {ys.map((t) => (
            <g key={t}>
              <line x1={left} x2={right} y1={y(t)} y2={y(t)} stroke={t === 0 ? "#9ca3af" : "#e5e7eb"} strokeWidth={1} />
              <text x={left - 6} y={y(t) + 4} textAnchor="end" fontSize={11} fill="#6b7280">
                {tick(t)}
              </text>
            </g>
          ))}
          {dates.map((d, i) =>
            // Counted back from the latest day, so that one is always labeled.
            (n - 1 - i) % every === 0 ? (
              <text key={d} x={x(i)} y={H - 8} textAnchor={n === 1 ? "middle" : i === n - 1 ? "end" : x(i) < left + 20 ? "start" : "middle"} fontSize={11} fill="#6b7280">
                {short(d)}
              </text>
            ) : null,
          )}
          {hover !== null && <line x1={x(hover)} x2={x(hover)} y1={top} y2={bottom} stroke="#9ca3af" strokeWidth={1} />}
          {lines.map((l) => (
            <g key={l.id}>
              <path d={path(l.values)} fill="none" stroke={l.color} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
              {l.values.map((v, i) => (v !== null && (i === hover || dot(l.values, i)) ? <circle key={i} cx={x(i)} cy={y(v)} r={4} fill={l.color} stroke="#fff" strokeWidth={2} /> : null))}
            </g>
          ))}
          {named &&
            ends.map(({ l, v }) => (
              <text key={l.id} x={right + 10} y={y(v) + 4} fontSize={12} fill="#374151">
                {l.label}
              </text>
            ))}
        </svg>
        {hover !== null && (
          <div
            role="status"
            className="pointer-events-none absolute top-2 z-10 w-max max-w-[16rem] rounded-md border border-gray-200 bg-white px-3 py-2 text-xs shadow-lg"
            style={x(hover) > width / 2 ? { right: width - x(hover) + 12 } : { left: x(hover) + 12 }}
          >
            <div className="text-gray-500">
              {short(dates[hover])}
              {dates[hover] === today && ", so far"}
            </div>
            {lines.map((l) => (
              <div key={l.id} className="mt-1 flex items-center gap-2">
                <span className="h-0.5 w-3 shrink-0" style={{ background: l.color }} />
                <strong className="tabular-nums text-gray-900">{fmt(l.values[hover], unit)}</strong>
                <span className="text-gray-600">{l.label}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

const pill = (on: boolean) =>
  `rounded-full border px-3 py-1 text-sm ${on ? "border-accent bg-accent text-white" : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"}`;

export function Trends({ series, presets, range, since, initial }: { series: Series[]; presets: Preset[]; range: Range; since: string | null; initial: string[] }) {
  const router = useRouter();
  const [loading, startLoading] = useTransition();
  const [slots, setSlots] = useState<Picked>(() => Array.from({ length: MAX }, (_, i) => initial[i] ?? null));
  const [choosing, setChoosing] = useState(false);
  const [find, setFind] = useState("");
  const { dates } = range;
  const [from, setFrom] = useState(dates[0]);
  const [to, setTo] = useState(dates[dates.length - 1]);
  useEffect(() => {
    setFrom(dates[0]);
    setTo(dates[dates.length - 1]);
  }, [dates]);

  const byId = useMemo(() => new Map(series.map((s) => [s.id, s])), [series]);
  const picked = slots.filter((s): s is string => s !== null);
  const lines = slots.flatMap((id, i): Line[] => {
    const s = id === null ? undefined : byId.get(id);
    return s ? [{ ...s, color: COLORS[i] }] : [];
  });
  const full = picked.length >= MAX;
  // A new address (the Trends tab, the back button) can ask for other stats than the ones on screen.
  const shown = useRef(picked);
  shown.current = picked;
  useEffect(() => {
    if (initial.length !== shown.current.length || initial.some((id) => !shown.current.includes(id))) setSlots(Array.from({ length: MAX }, (_, i) => initial[i] ?? null));
  }, [initial]);

  const rangeQuery = range.days ? `days=${range.days}` : `from=${dates[0]}&to=${dates[dates.length - 1]}`;
  const url = (ids: string[], r: string) => `/shipit/stats?tab=trends&${r}&metrics=${ids.join(",")}`;
  const apply = (next: Picked) => {
    setSlots(next);
    window.history.replaceState(null, "", url(next.filter((s): s is string => s !== null), rangeQuery));
  };
  const load = (r: string) => startLoading(() => router.push(url(picked, r), { scroll: false }));
  const toggle = (id: string) => {
    const i = slots.indexOf(id);
    if (i >= 0) return apply(slots.map((s, k) => (k === i ? null : s)));
    const free = slots.indexOf(null);
    if (free >= 0) apply(slots.map((s, k) => (k === free ? id : s)));
  };
  const same = (p: Preset) => p.metrics.length === picked.length && p.metrics.every((x) => picked.includes(x));

  const q = find.trim().toLowerCase();
  const groups = useMemo(() => Array.from(new Set(series.map((s) => s.group))), [series]);
  const match = (s: Series) => !q || `${s.group} ${s.label}`.toLowerCase().includes(q);
  const partial = lines.some((l) => l.recent) && (since === null || dates[0] < since);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        {[7, 30, 90].map((d) => (
          <button key={d} type="button" className={pill(range.days === d)} aria-pressed={range.days === d} onClick={() => load(`days=${d}`)}>
            {d} days
          </button>
        ))}
        <form
          className="flex flex-wrap items-center gap-2 text-sm text-gray-700 sm:ml-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (from && to) load(`from=${from}&to=${to}`);
          }}
        >
          <input type="date" aria-label="From" value={from} min={range.min} max={range.today} onChange={(e) => setFrom(e.target.value)} className="rounded border border-gray-300 bg-white px-2 py-1" />
          <span>to</span>
          <input type="date" aria-label="To" value={to} min={range.min} max={range.today} onChange={(e) => setTo(e.target.value)} className="rounded border border-gray-300 bg-white px-2 py-1" />
          <button type="submit" className={pill(range.days === null)}>
            Use these dates
          </button>
        </form>
      </div>

      <div className="mt-6 text-sm font-semibold text-gray-900">Quick picks</div>
      <div className="mt-2 flex flex-wrap gap-2">
        {presets.map((p) => (
          <button key={p.id} type="button" className={pill(same(p))} aria-pressed={same(p)} onClick={() => apply(Array.from({ length: MAX }, (_, i) => p.metrics[i] ?? null))}>
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
        <div className="text-sm font-semibold text-gray-900">On the chart</div>
        <button type="button" className="text-sm font-medium text-accent hover:underline" aria-expanded={choosing} onClick={() => setChoosing(!choosing)}>
          {choosing ? "Done choosing" : "Choose stats"}
        </button>
      </div>

      {choosing && (
        <div className="mt-2 rounded-lg border border-gray-200 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Find a stat" aria-label="Find a stat" className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm sm:w-64" />
            <span className="text-sm text-gray-500">
              {picked.length} of {MAX}
              {full && ": take one off to add another"}
            </span>
          </div>
          <div className="mt-3 max-h-80 overflow-y-auto">
            {groups.map((g) => {
              const items = series.filter((s) => s.group === g && match(s));
              return items.length ? (
                <fieldset key={g} className="mb-4">
                  <legend className="text-sm font-semibold text-gray-900">{g}</legend>
                  <div className="mt-1 grid gap-x-6 sm:grid-cols-2">
                    {items.map((s) => {
                      const on = picked.includes(s.id);
                      return (
                        <label key={s.id} className={`flex items-center gap-2 py-1 text-sm ${!on && full ? "text-gray-400" : "text-gray-700"}`}>
                          <input type="checkbox" checked={on} disabled={!on && full} onChange={() => toggle(s.id)} />
                          {s.label}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : null;
            })}
            {!series.some(match) && <p className="text-sm text-gray-500">No stat matches “{find}”.</p>}
          </div>
        </div>
      )}

      <div className={loading ? "opacity-50 transition-opacity" : "transition-opacity"} aria-busy={loading}>
        {lines.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-2 rounded-lg border border-gray-200 py-1.5 pl-3 pr-1 text-sm">
                <span className="h-0.5 w-4" style={{ background: l.color }} />
                <span className="text-gray-700">{l.label}</span>
                <strong className="tabular-nums text-gray-900">{fmt(l.total, l.unit)}</strong>
                <button type="button" className="px-2 text-gray-500 hover:text-gray-900" aria-label={`Take ${l.label} off the chart`} onClick={() => toggle(l.id)}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
        {lines.length === 0 && <p className="mt-6 rounded-lg border border-gray-200 p-8 text-center text-sm text-gray-500">Nothing picked. Use a quick pick, or choose stats.</p>}

        {UNITS.map(({ unit, title }) => {
          const mine = lines.filter((l) => l.unit === unit);
          return mine.length ? <Chart key={unit} title={title} dates={dates} lines={mine} unit={unit} today={range.today} /> : null;
        })}

        {(picked.includes("players_back") || picked.includes("players_share")) && (
          <p className="mt-2 text-sm text-gray-500">
            Returning players had played on an earlier day. Someone who comes back on three days counts on each of them, in the total and the share too. The
            number beside the share covers all the dates shown.
          </p>
        )}

        {partial && (
          <p className="mt-2 text-sm text-gray-500">
            {since
              ? `Some of these have only been counted by day since ${short(since)}, ${since.slice(0, 4)}, so their lines start there.`
              : "Some of these aren't counted by day yet. Their lines start with the next visit to the game."}
          </p>
        )}

        {lines.length > 0 && (
          <details className="mt-6">
            <summary className="cursor-pointer text-sm font-semibold text-gray-900">Show the numbers</summary>
            <div className="overflow-x-auto">
              <table className="mt-2 w-full text-sm tabular-nums">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-gray-500">
                    <th className="py-2 pr-4 font-medium">Day (UTC)</th>
                    {lines.map((l) => (
                      <th key={l.id} className="py-2 pl-4 text-right font-medium">
                        {l.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dates
                    .map((d, i) => (
                      <tr key={d} className="border-b border-gray-100">
                        <td className="whitespace-nowrap py-2 pr-4 text-gray-700">{d}</td>
                        {lines.map((l) => (
                          <td key={l.id} className="py-2 pl-4 text-right">
                            {fmt(l.values[i], l.unit)}
                          </td>
                        ))}
                      </tr>
                    ))
                    .reverse()}
                </tbody>
              </table>
            </div>
          </details>
        )}
      </div>
    </div>
  );
}
