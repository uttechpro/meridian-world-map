import { useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { geoGraticule, geoNaturalEarth1, geoPath, type GeoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import "d3-transition";
import { Minus, Plus, RotateCcw } from "lucide-react";
import { focusBounds, worldShapes } from "@/lib/geo";
import {
  BIN_LABELS,
  countryById,
  formatSpan,
  formatValue,
  type MetricId,
} from "@/lib/metrics";

const RAMP = ["bg-ramp-0", "bg-ramp-1", "bg-ramp-2", "bg-ramp-3", "bg-ramp-4"] as const;

type Bounds = [[number, number], [number, number]];

type Drawing = {
  shapes: Array<{ id: string | null; key: string; d: string; feature: { id?: string | number; type: string; geometry: { type: string; coordinates: unknown } | null } }>;
  sphere: string;
  graticule: string;
  path: GeoPath;
  width: number;
  height: number;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Choropleth({
  metric,
  bins,
  ranges,
  hoverId,
  selectedId,
  focusToken,
  focusId,
  onHover,
  onSelect,
}: {
  metric: MetricId;
  bins: Map<string, number>;
  ranges: Array<{ min: number; max: number } | null>;
  hoverId: string | null;
  selectedId: string | null;
  focusToken: number;
  focusId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior | null>(null);
  const drawingRef = useRef<Drawing | null>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [pointerId, setPointerId] = useState<string | null>(null);
  const pressRef = useRef<{ id: string; x: number; y: number } | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;
    const measure = () => {
      const w = Math.round(node.clientWidth);
      const h = Math.round(node.clientHeight);
      if (w < 20 || h < 20) return;
      setSize((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const drawing = useMemo(() => {
    if (!size) return null;
    const projection = geoNaturalEarth1();
    const path = geoPath(projection);
    const pad = 16;
    projection.fitExtent(
      [
        [pad, pad],
        [size.w - pad, size.h - pad],
      ],
      { type: "Sphere" },
    );
    const shapes = worldShapes().map((shape) => ({
      ...shape,
      d: path(shape.feature) ?? "",
    }));
    return {
      shapes,
      sphere: path({ type: "Sphere" }) ?? "",
      graticule: path(geoGraticule().step([20, 20])()) ?? "",
      path,
      width: size.w,
      height: size.h,
    };
  }, [size]);

  drawingRef.current = drawing;

  useEffect(() => {
    const svg = svgRef.current;
    const drawingNow = drawingRef.current;
    if (!svg || !drawingNow) return;
    const behavior = zoom()
      .scaleExtent([1, 28])
      .translateExtent([
        [0, 0],
        [drawingNow.width, drawingNow.height],
      ])
      .on("start", (event) => {
        if (event.sourceEvent) svg.classList.add("is-panning");
      })
      .on("zoom", (event) => {
        const layer = svg.querySelector("[data-layer]");
        layer?.setAttribute("transform", event.transform.toString());
      })
      .on("end", () => {
        svg.classList.remove("is-panning");
      });
    select(svg).call(behavior);
    zoomRef.current = behavior;
    return () => {
      select(svg).on(".zoom", null);
      zoomRef.current = null;
    };
  }, [drawing]);

  useEffect(() => {
    if (!focusToken || !focusId) return;
    const svg = svgRef.current;
    const behavior = zoomRef.current;
    const drawingNow = drawingRef.current;
    if (!svg || !behavior || !drawingNow) return;
    const parts = drawingNow.shapes.filter((shape) => shape.id === focusId).map((shape) => shape.feature);
    const bounds = focusBounds(parts, drawingNow.path);
    if (!bounds) return;
    const transform = frameTransform(bounds, drawingNow.width, drawingNow.height);
    const target = prefersReducedMotion() ? select(svg) : select(svg).transition().duration(420);
    target.call(behavior.transform as (...args: unknown[]) => void, transform);
  }, [focusToken, focusId]);

  function nudge(next: (behavior: ZoomBehavior, target: ReturnType<typeof select>) => void) {
    const svg = svgRef.current;
    const behavior = zoomRef.current;
    if (!svg || !behavior) return;
    const target = prefersReducedMotion() ? select(svg) : select(svg).transition().duration(250);
    next(behavior, target);
  }

  const tipCountry = pointerId ? countryById.get(pointerId) : undefined;
  const tipBin = pointerId ? bins.get(pointerId) : undefined;
  const tipReading = tipCountry ? tipCountry[metric] : null;

  function moveTip(event: PointerEvent<SVGSVGElement>) {
    const tip = tipRef.current;
    if (!tip || event.pointerType === "touch") return;
    const width = tip.offsetWidth || 180;
    const height = tip.offsetHeight || 72;
    let x = event.clientX + 14;
    let y = event.clientY + 14;
    if (x + width > window.innerWidth - 8) x = event.clientX - width - 14;
    if (y + height > window.innerHeight - 8) y = event.clientY - height - 14;
    tip.style.transform = `translate3d(${Math.max(8, x)}px, ${Math.max(8, y)}px, 0)`;
  }

  const legendMin = ranges.find((range) => range)?.min;
  const legendMax = [...ranges].reverse().find((range) => range)?.max;
  const highlight = hoverId && hoverId !== selectedId ? hoverId : pointerId;

  return (
    <div className="relative flex min-h-0 min-w-0 flex-col bg-bg">
      <div ref={wrapRef} className="relative min-h-0 min-w-0 flex-1">
        {drawing ? (
          <svg
            ref={svgRef}
            className="atlas-svg absolute inset-0"
            width={drawing.width}
            height={drawing.height}
            role="group"
            aria-label="World map"
            onPointerMove={moveTip}
            onPointerLeave={() => {
              setPointerId(null);
              onHover(null);
            }}
          >
            <g data-layer="">
              <path d={drawing.sphere} className="sphere" />
              <path d={drawing.graticule} className="graticule" />
              {drawing.shapes.map((shape) => {
                const bin = shape.id ? bins.get(shape.id) : undefined;
                const named = shape.id ? countryById.get(shape.id) : undefined;
                return (
                  <path
                    key={shape.key}
                    d={shape.d}
                    data-bin={bin ?? undefined}
                    className={named ? "country is-interactive" : "country"}
                    onPointerEnter={(event) => {
                      if (!shape.id || !named || event.pointerType === "touch") return;
                      setPointerId(shape.id);
                      onHover(shape.id);
                    }}
                    onPointerDown={(event) => {
                      if (!shape.id || !named) return;
                      pressRef.current = { id: shape.id, x: event.clientX, y: event.clientY };
                    }}
                    onPointerUp={(event) => {
                      const press = pressRef.current;
                      pressRef.current = null;
                      if (!shape.id || !named || !press || press.id !== shape.id) return;
                      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6) return;
                      onSelect(shape.id);
                    }}
                  >
                    {named ? <title>{named.name}</title> : null}
                  </path>
                );
              })}
              {overlayPaths(drawing.shapes, selectedId, "mark mark-selected")}
              {overlayPaths(drawing.shapes, highlight, "mark mark-hover")}
            </g>
          </svg>
        ) : (
          <div className="absolute inset-0 grid place-items-center text-sm text-faint">Preparing the map</div>
        )}

        <div className="pointer-events-none absolute top-3 right-3 z-10">
          <div className="pointer-events-auto flex flex-col rounded-md border border-line bg-elevated p-1">
            <ZoomButton label="Zoom in" onClick={() => nudge((behavior, target) => target.call(behavior.scaleBy as (...args: unknown[]) => void, 1.6))}>
              <Plus className="size-4" strokeWidth={1.75} />
            </ZoomButton>
            <ZoomButton label="Zoom out" onClick={() => nudge((behavior, target) => target.call(behavior.scaleBy as (...args: unknown[]) => void, 1 / 1.6))}>
              <Minus className="size-4" strokeWidth={1.75} />
            </ZoomButton>
            <span className="mx-1 my-1 h-px bg-line" />
            <ZoomButton label="Reset view" onClick={() => nudge((behavior, target) => target.call(behavior.transform as (...args: unknown[]) => void, zoomIdentity))}>
              <RotateCcw className="size-4" strokeWidth={1.75} />
            </ZoomButton>
          </div>
        </div>
      </div>

      <div className="z-10 shrink-0 px-3 pb-3 lg:pointer-events-none lg:absolute lg:bottom-3 lg:left-3 lg:max-w-xs lg:px-0 lg:pb-0">
        <div className="rounded-md border border-line bg-elevated px-3 py-2.5 lg:bg-elevated/95">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-xs font-medium text-fg">Quintiles</p>
            <p className="text-xs text-faint">Drag, scroll, or pinch</p>
          </div>
          <div className="mt-2 flex h-2 overflow-hidden rounded-sm">
            {RAMP.map((tone) => (
              <div key={tone} className={`h-full flex-1 ${tone}`} />
            ))}
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-muted tabular-nums">
            <span>{legendMin == null ? "—" : formatValue(metric, legendMin, "compact")}</span>
            <span className="inline-flex items-center gap-1.5 text-faint">
              <span className="size-2 rounded-sm bg-land" />
              No data
            </span>
            <span>{legendMax == null ? "—" : formatValue(metric, legendMax, "compact")}</span>
          </div>
          <p className="sr-only">
            {ranges
              .map((range, index) =>
                range ? `${BIN_LABELS[index]} ${formatSpan(metric, range.min, range.max)}` : "",
              )
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      </div>

      {mounted
        ? createPortal(
            <div
              ref={tipRef}
              className="tip pointer-events-none fixed top-0 left-0 z-50 rounded-md border border-line bg-elevated px-3 py-2 shadow-float"
              style={{ opacity: tipCountry && tipReading ? 1 : 0 }}
              aria-hidden
            >
              {tipCountry && tipReading ? (
                <>
                  <p className="text-sm font-medium text-fg">{tipCountry.name}</p>
                  <p className="text-sm text-muted tabular-nums">{formatValue(metric, tipReading.value)}</p>
                  <p className="text-xs text-faint">
                    {tipBin == null ? "No quintile" : BIN_LABELS[tipBin]} · {tipReading.year}
                  </p>
                </>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function overlayPaths(
  shapes: Array<{ id: string | null; key: string; d: string }>,
  id: string | null | undefined,
  className: string,
) {
  if (!id) return null;
  return shapes
    .filter((shape) => shape.id === id)
    .map((shape) => <path key={`${className}-${shape.key}`} d={shape.d} className={className} />);
}

function frameTransform(bounds: Bounds, width: number, height: number): ZoomTransform {
  const [[x0, y0], [x1, y1]] = bounds;
  const dx = Math.max(x1 - x0, 1);
  const dy = Math.max(y1 - y0, 1);
  const k = Math.max(1, Math.min(28, 0.78 / Math.max(dx / width, dy / height)));
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-cx, -cy);
}

function ZoomButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-11 items-center justify-center rounded-sm text-fg hover:bg-subtle"
    >
      {children}
    </button>
  );
}
