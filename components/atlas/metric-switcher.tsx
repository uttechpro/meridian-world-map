import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { METRICS, type MetricId } from "@/lib/metrics";

export function MetricSwitcher({
  metric,
  onChange,
}: {
  metric: MetricId;
  onChange: (metric: MetricId) => void;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const [ready, setReady] = useState(false);
  const index = Math.max(0, METRICS.findIndex((item) => item.id === metric));

  useEffect(() => {
    const button = refs.current[index];
    const parent = button?.parentElement;
    if (!button || !parent) return;
    const measure = () => setPill({ x: button.offsetLeft, w: button.offsetWidth });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [index]);

  useEffect(() => {
    if (pill) setReady(true);
  }, [pill]);

  return (
    <div
      role="radiogroup"
      aria-label="Metric"
      className="scroll-none relative flex max-w-full gap-1 overflow-x-auto rounded-full bg-subtle p-1"
    >
      <span
        aria-hidden
        data-ready={ready ? "true" : "false"}
        className="metric-pill pointer-events-none absolute top-1 bottom-1 rounded-full bg-accent"
        style={{
          width: pill?.w ?? 0,
          transform: `translate3d(${pill?.x ?? 0}px, 0, 0)`,
          opacity: pill ? 1 : 0,
        }}
      />
      {METRICS.map((item, itemIndex) => {
        const selected = item.id === metric;
        return (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[itemIndex] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(item.id)}
            className={cn(
              "relative z-10 min-h-11 shrink-0 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap",
              selected ? "text-accent-fg" : "text-muted hover:text-fg",
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
