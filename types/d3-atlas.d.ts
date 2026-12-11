declare module "d3-geo" {
  export interface GeoPath {
    (object: object): string | null | undefined;
    bounds(object: object): [[number, number], [number, number]];
  }
  export interface GeoProjection {
    fitExtent(extent: [[number, number], [number, number]], object: object): this;
  }
  export function geoNaturalEarth1(): GeoProjection;
  export function geoPath(projection: GeoProjection): GeoPath;
  export function geoGraticule(): {
    step(step: [number, number]): { (): object };
  };
  export function geoArea(object: object): number;
  export function geoCentroid(object: object): [number, number];
  export function geoDistance(a: [number, number], b: [number, number]): number;
}

declare module "d3-selection" {
  export interface Selection {
    call(fn: (...args: unknown[]) => void, ...args: unknown[]): this;
    on(type: string, listener: null): this;
    attr(name: string, value: string | number): this;
    classed(name: string, value: boolean): this;
    style(name: string, value: string | null): this;
    transition(): Selection;
    duration(ms: number): this;
    node(): Element | null;
  }
  export function select(node: Element | null): Selection;
}

declare module "d3-zoom" {
  export interface ZoomTransform {
    k: number;
    x: number;
    y: number;
    toString(): string;
    translate(x: number, y: number): ZoomTransform;
    scale(k: number): ZoomTransform;
  }
  export interface ZoomEvent {
    transform: ZoomTransform;
    sourceEvent: Event | null;
  }
  export interface ZoomBehavior {
    (selection: unknown): void;
    scaleExtent(extent: [number, number]): this;
    translateExtent(extent: [[number, number], [number, number]]): this;
    on(type: string, listener: ((event: ZoomEvent) => void) | null): this;
    transform(selection: unknown, transform: ZoomTransform): void;
    scaleBy(selection: unknown, k: number): void;
  }
  export function zoom(): ZoomBehavior;
  export const zoomIdentity: ZoomTransform;
}

declare module "d3-scale" {
  export interface QuantileScale {
    (value: number): number;
  }
  export function scaleQuantile(): {
    domain(values: Iterable<number>): {
      range(range: number[]): QuantileScale;
    };
  };
}

declare module "d3-transition" {}

declare module "topojson-client" {
  export function feature(
    topology: unknown,
    object: unknown,
  ): { features: Array<{ id?: string | number; type: string; geometry: { type: string; coordinates: unknown } | null }> };
}
