import { geoArea, geoCentroid, geoDistance } from "d3-geo";
import { feature } from "topojson-client";
import atlasRaw from "@/data/countries-50m.json?raw";

export type GeoFeature = {
  id?: string | number;
  type: string;
  geometry: { type: string; coordinates: unknown } | null;
};

export type MapShape = {
  id: string | null;
  key: string;
  feature: GeoFeature;
};

type Poly = {
  coords: unknown;
  centroid: [number, number];
  area: number;
};

/** Keep exclaves that sit near the main landmass; drop distant overseas fragments. */
const NEAR_RADIANS = 0.22;

let shapes: MapShape[] | null = null;

export function worldShapes(): MapShape[] {
  if (shapes) return shapes;
  const atlas = JSON.parse(atlasRaw) as { objects: { countries: unknown } };
  const collection = feature(atlas, atlas.objects.countries);
  const next: MapShape[] = [];
  collection.features.forEach((item, index) => {
    const id = item.id == null ? null : String(item.id);
    if (id === "010") return;
    next.push({ id, key: `${id ?? "x"}-${index}`, feature: item });
  });
  shapes = next;
  return next;
}

function polygonsOf(items: GeoFeature[]): Poly[] {
  const polys: Poly[] = [];
  for (const item of items) {
    const geometry = item.geometry;
    if (!geometry) continue;
    const parts =
      geometry.type === "Polygon"
        ? [geometry.coordinates]
        : geometry.type === "MultiPolygon"
          ? (geometry.coordinates as unknown[])
          : [];
    for (const coordinates of parts) {
      const poly = { type: "Polygon", coordinates };
      polys.push({
        coords: coordinates,
        centroid: geoCentroid(poly),
        area: geoArea(poly),
      });
    }
  }
  return polys;
}

export function focusBounds(
  items: GeoFeature[],
  path: { bounds(object: object): [[number, number], [number, number]] },
) {
  const polys = polygonsOf(items);
  if (!polys.length) return null;
  polys.sort((a, b) => b.area - a.area);
  const anchor = polys[0].centroid;
  const near = polys.filter((poly) => geoDistance(poly.centroid, anchor) <= NEAR_RADIANS);
  const use = near.length ? near : [polys[0]];
  const geometry =
    use.length === 1
      ? { type: "Polygon", coordinates: use[0].coords }
      : { type: "MultiPolygon", coordinates: use.map((poly) => poly.coords) };
  const bounds = path.bounds(geometry);
  if (!bounds.flat().every((value) => Number.isFinite(value))) return null;
  if (bounds[1][0] - bounds[0][0] < 0.5 && bounds[1][1] - bounds[0][1] < 0.5) return null;
  return bounds;
}
