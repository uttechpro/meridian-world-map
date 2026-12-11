import { useMemo, useState } from "react";
import { scaleQuantile } from "d3-scale";
import { Choropleth } from "@/components/atlas/choropleth";
import { CountryPanel } from "@/components/atlas/country-panel";
import { MetricSwitcher } from "@/components/atlas/metric-switcher";
import { countries, countryById, type MetricId } from "@/lib/metrics";

export function AtlasApp() {
  const [metric, setMetric] = useState<MetricId>("life");
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState<{ id: string; token: number } | null>(null);

  const model = useMemo(() => buildModel(metric), [metric]);
  const selected = selectedId ? (countryById.get(selectedId) ?? null) : null;

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-bg text-fg">
      <header className="flex shrink-0 flex-col gap-3 border-b border-line px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-none tracking-tight">Meridian</h1>
          <p className="mt-1 text-sm text-muted">World indicators</p>
        </div>
        <MetricSwitcher metric={metric} onChange={setMetric} />
      </header>
      <div className="atlas-body">
        <Choropleth
          metric={metric}
          bins={model.bins}
          ranges={model.ranges}
          hoverId={hoverId}
          selectedId={selectedId}
          focusToken={focus?.token ?? 0}
          focusId={focus?.id ?? null}
          onHover={setHoverId}
          onSelect={(id) => setSelectedId(id)}
        />
        <CountryPanel
          metric={metric}
          onMetric={setMetric}
          selected={selected}
          hoverId={hoverId}
          query={query}
          onQuery={setQuery}
          onHover={setHoverId}
          onSelect={(id) => {
            setSelectedId(id);
            setFocus((prev) => ({ id, token: (prev?.token ?? 0) + 1 }));
          }}
        />
      </div>
    </main>
  );
}

function buildModel(metric: MetricId) {
  const values: number[] = [];
  for (const country of countries) {
    const reading = country[metric];
    if (reading) values.push(reading.value);
  }
  const scale = scaleQuantile().domain(values).range([0, 1, 2, 3, 4]);
  const bins = new Map<string, number>();
  const groups: number[][] = [[], [], [], [], []];
  for (const country of countries) {
    const reading = country[metric];
    if (!reading) continue;
    const bin = scale(reading.value);
    bins.set(country.id, bin);
    groups[bin]?.push(reading.value);
  }
  const ranges = groups.map((group) =>
    group.length ? { min: Math.min(...group), max: Math.max(...group) } : null,
  );
  return { bins, ranges };
}
