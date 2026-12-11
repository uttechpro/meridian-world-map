import {
  countries as sourceCountries,
  DATA_NOTE,
  type CountryRecord,
  type Reading,
} from "@/data/indicators";

export type { CountryRecord, Reading };
export { DATA_NOTE };

/** Antarctica dominates the plate and has no indicator rows worth ranking. */
export const countries: CountryRecord[] = sourceCountries.filter((country) => country.id !== "010");

export const countryById = new Map(countries.map((country) => [country.id, country]));

export const METRICS = [
  {
    id: "life",
    label: "Life expectancy",
    hint: "Years a newborn is expected to live",
    kind: "years",
  },
  {
    id: "income",
    label: "Income per person",
    hint: "GDP per capita, current US$",
    kind: "money",
  },
  {
    id: "internet",
    label: "Internet use",
    hint: "Share of people online",
    kind: "points",
  },
  {
    id: "urban",
    label: "Urban population",
    hint: "Share of people living in cities",
    kind: "points",
  },
] as const;

export type MetricId = (typeof METRICS)[number]["id"];

export const BIN_LABELS = ["Lowest", "Low", "Middle", "High", "Highest"] as const;

const moneyFull = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const moneyCompact = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

type Cache = {
  asc: number[];
  median: number;
};

const cache = new Map<MetricId, Cache>();

function stats(metric: MetricId): Cache {
  const hit = cache.get(metric);
  if (hit) return hit;
  const asc = countries
    .map((country) => country[metric]?.value)
    .filter((value): value is number => value != null)
    .sort((a, b) => a - b);
  const mid = Math.floor(asc.length / 2);
  const median =
    asc.length === 0
      ? 0
      : asc.length % 2 === 1
        ? asc[mid]
        : (asc[mid - 1] + asc[mid]) / 2;
  const next = { asc, median };
  cache.set(metric, next);
  return next;
}

export function readingOf(country: CountryRecord, metric: MetricId): Reading | null {
  return country[metric];
}

export function metricMeta(metric: MetricId) {
  return METRICS.find((item) => item.id === metric) ?? METRICS[0];
}

export function formatValue(metric: MetricId, value: number, mode: "full" | "compact" = "full") {
  if (metric === "income") {
    return mode === "compact" ? moneyCompact.format(value) : moneyFull.format(value);
  }
  const digits = value.toFixed(1).replace(/\.0$/, "");
  if (metric === "life") return mode === "compact" ? digits : `${digits} years`;
  return `${digits}%`;
}

export function formatSpan(metric: MetricId, min: number, max: number) {
  const a = formatValue(metric, min, "compact");
  const b = formatValue(metric, max, "compact");
  return a === b ? a : `${a}–${b}`;
}

export function formatDelta(metric: MetricId, delta: number) {
  if (Math.abs(delta) < (metric === "income" ? 1 : 0.05)) return "At the median";
  const direction = delta > 0 ? "above" : "below";
  const abs = Math.abs(delta);
  if (metric === "life") return `${abs.toFixed(1)} years ${direction} the median`;
  if (metric === "income") return `${moneyCompact.format(abs)} ${direction} the median`;
  return `${abs.toFixed(1)} points ${direction} the median`;
}

export function ordinal(n: number) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export type RankInfo = { rank: number; tied: boolean; total: number };

export function rankFor(metric: MetricId, value: number): RankInfo {
  const { asc } = stats(metric);
  let better = 0;
  let same = 0;
  for (const item of asc) {
    if (item > value) better += 1;
    else if (item === value) same += 1;
  }
  return { rank: better + 1, tied: same > 1, total: asc.length };
}

export function percentile(metric: MetricId, value: number) {
  const { asc } = stats(metric);
  if (asc.length < 2) return 100;
  let below = 0;
  for (const item of asc) if (item < value) below += 1;
  return (below / (asc.length - 1)) * 100;
}

export function medianOf(metric: MetricId) {
  return stats(metric).median;
}

export function normalizeName(value: string) {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export function rankedCountries(metric: MetricId, query: string) {
  const q = normalizeName(query.trim());
  const pool = q
    ? countries.filter((country) => normalizeName(country.name).includes(q))
    : countries.filter((country) => country[metric] != null);
  pool.sort((a, b) => {
    const av = a[metric]?.value;
    const bv = b[metric]?.value;
    if (av == null && bv == null) return a.name.localeCompare(b.name);
    if (av == null) return 1;
    if (bv == null) return -1;
    return bv - av || a.name.localeCompare(b.name);
  });
  return pool;
}
