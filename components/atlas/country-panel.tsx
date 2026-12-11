import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  DATA_NOTE,
  formatDelta,
  formatValue,
  medianOf,
  METRICS,
  metricMeta,
  ordinal,
  percentile,
  rankedCountries,
  rankFor,
  readingOf,
  type CountryRecord,
  type MetricId,
  type RankInfo,
} from "@/lib/metrics";

export function CountryPanel({
  metric,
  onMetric,
  selected,
  hoverId,
  query,
  onQuery,
  onHover,
  onSelect,
}: {
  metric: MetricId;
  onMetric: (metric: MetricId) => void;
  selected: CountryRecord | null;
  hoverId: string | null;
  query: string;
  onQuery: (query: string) => void;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const rows = rankedCountries(metric, query);
  const meta = metricMeta(metric);
  const selectedReading = selected ? readingOf(selected, metric) : null;
  const rank = selectedReading ? rankFor(metric, selectedReading.value) : null;

  return (
    <aside className="flex min-h-0 min-w-0 flex-col overflow-y-auto border-t border-line bg-elevated lg:overflow-hidden lg:border-t-0 lg:border-l">
      <div className="px-4 pt-4 pb-3">
        {selected ? (
          <SelectedCountry
            country={selected}
            metric={metric}
            rank={rank}
            onMetric={onMetric}
          />
        ) : (
          <div>
            <h2 className="font-display text-2xl leading-tight text-balance">Select a country</h2>
            <p className="mt-1 text-sm text-pretty text-muted">
              Click the map or a row. Switch the metric and this country stays selected.
            </p>
          </div>
        )}
      </div>

      <div className="sticky top-0 z-10 bg-elevated px-4 py-3 lg:static">
        <label className="relative block">
          <span className="sr-only">Search countries</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(event) => onQuery(event.target.value)}
            placeholder="Search countries"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            className="h-11 w-full rounded-md border border-line bg-bg pr-11 pl-10 text-sm text-fg outline-none placeholder:text-faint"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => onQuery("")}
              className="absolute top-0 right-0 flex size-11 items-center justify-center text-faint hover:text-fg"
            >
              <X className="size-4" strokeWidth={1.75} />
            </button>
          ) : null}
        </label>
      </div>

      <div className="px-2 pb-2 lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        <p className="px-2 pb-1 text-xs text-faint">
          {rows.length} {query ? "matches" : "countries"} · {meta.label}
        </p>
        {rows.length === 0 ? (
          <p className="px-2 py-6 text-sm text-muted">No country matches that search.</p>
        ) : (
          <ul>
            {rows.map((country) => {
              const reading = readingOf(country, metric);
              const info = reading ? rankFor(metric, reading.value) : null;
              const active = selected?.id === country.id;
              const hovered = hoverId === country.id;
              return (
                <li key={country.id}>
                  <button
                    id={`country-row-${country.id}`}
                    type="button"
                    aria-current={active ? "true" : undefined}
                    onClick={() => onSelect(country.id)}
                    onMouseEnter={() => onHover(country.id)}
                    onMouseLeave={() => onHover(null)}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-2 text-left",
                      active ? "row-selected" : hovered ? "bg-subtle" : "hover:bg-subtle",
                    )}
                  >
                    <span className="w-8 shrink-0 text-right text-xs text-faint tabular-nums">
                      {info ? info.rank : "–"}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm text-fg">{country.name}</span>
                    <span className="shrink-0 text-sm text-muted tabular-nums">
                      {reading ? formatValue(metric, reading.value, "compact") : "—"}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <p className="shrink-0 border-t border-line px-4 py-2 text-xs text-pretty text-faint">{DATA_NOTE}</p>
    </aside>
  );
}

function SelectedCountry({
  country,
  metric,
  rank,
  onMetric,
}: {
  country: CountryRecord;
  metric: MetricId;
  rank: RankInfo | null;
  onMetric: (metric: MetricId) => void;
}) {
  const meta = metricMeta(metric);
  const reading = readingOf(country, metric);
  const delta = reading ? reading.value - medianOf(metric) : null;

  return (
    <div>
      <p className="text-xs tracking-wide text-faint uppercase">{country.region || "Territory"}</p>
      <h2 className="mt-1 font-display text-3xl leading-none text-balance">{country.name}</h2>
      <p key={`${country.id}-${metric}`} className="stat-swap mt-3 font-display text-4xl leading-none tabular-nums">
        {reading ? formatValue(metric, reading.value) : "No data"}
      </p>
      <p className="mt-2 text-sm text-muted">
        {meta.hint}
        {reading ? ` · ${reading.year}` : ""}
      </p>
      {rank && delta != null ? (
        <p className="mt-1 text-sm text-fg">
          {rank.tied ? `Tied for ${ordinal(rank.rank)}` : ordinal(rank.rank)} of {rank.total}
          <span className="text-muted"> · {formatDelta(metric, delta)}</span>
        </p>
      ) : (
        <p className="mt-1 text-sm text-muted">Not reported for this indicator.</p>
      )}

      <div className="mt-4">
        <p className="text-xs text-faint">All indicators</p>
        <ul className="mt-1">
          {METRICS.map((item) => {
            const itemReading = readingOf(country, item.id);
            const width = itemReading ? percentile(item.id, itemReading.value) : 0;
            const active = item.id === metric;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onMetric(item.id)}
                  aria-pressed={active}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-3 rounded-sm px-2 py-1.5 text-left",
                    active ? "bg-subtle" : "hover:bg-bg",
                  )}
                >
                  <span className={cn("w-28 shrink-0 text-sm", active ? "text-fg" : "text-muted")}>
                    {item.label === "Income per person" ? "Income" : item.label === "Urban population" ? "Urban" : item.label === "Life expectancy" ? "Life" : "Internet"}
                  </span>
                  <span className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-bg">
                    <span className="profile-bar block h-full rounded-full bg-ramp-2" style={{ width: `${width}%` }} />
                  </span>
                  <span className="w-16 shrink-0 text-right text-sm text-muted tabular-nums">
                    {itemReading ? formatValue(item.id, itemReading.value, "compact") : "—"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
