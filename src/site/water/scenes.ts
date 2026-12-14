type Point = [x: number, y: number];

export interface WaterScene {
  /** Size of the original photograph, the units of the outline. */
  size: Point;
  /** Convex outline of the water, clockwise on screen. Nothing outside it ever moves. */
  outline: Point[];
  /** Height of the horizon as a share of the photo; null for views looking down. */
  horizon: number | null;
  /** Wave size: close-ups need longer waves than a whole pool. */
  swell?: number;
  /** A round solid thing under water that must not bend: centre and radius. */
  still?: [x: number, y: number, radius: number];
}

const full = (width: number, height: number): WaterScene => ({
  size: [width, height],
  outline: [[0, 0], [width, 0], [width, height], [0, height]],
  horizon: null,
});

const villa: WaterScene = {
  size: [1672, 941],
  outline: [[0, 778], [593, 511], [1008, 511], [1652, 832], [0, 832]],
  horizon: 0.48,
};

export const WATER_SCENES = {
  hero: villa,
  'hero-day': villa,
  'hour-dawn': villa,
  'hour-sunset': villa,
  'hour-night': villa,
  'project-hillside': {
    size: [1536, 1024],
    outline: [[250, 775], [820, 546], [1215, 548], [1440, 905], [900, 868]],
    horizon: 0.4,
  },
  'wide-courtyard': {
    size: [1672, 941],
    outline: [[752, 503], [900, 503], [1240, 888], [522, 888]],
    horizon: 0.4,
  },
  'wide-garden': {
    size: [1672, 941],
    outline: [[690, 545], [1138, 578], [1068, 808], [440, 708]],
    horizon: 0.3,
  },
  water: { ...full(1536, 1024), swell: 1.6 },
  'plan-water': { ...full(1672, 941), swell: 1.4 },
  'material-tile': { ...full(1122, 1402), swell: 3 },
  'material-stone': {
    size: [1122, 1402],
    outline: [[975, 0], [1122, 0], [1122, 1402], [190, 1402]],
    horizon: -0.35,
    swell: 2.6,
  },
  'material-light': {
    size: [1122, 1402],
    outline: [[0, 438], [1122, 376], [1122, 1402], [0, 1402]],
    horizon: -0.05,
    swell: 2.6,
    still: [545, 750, 105],
  },
} satisfies Record<string, WaterScene>;

export type WaterName = keyof typeof WATER_SCENES;

export const sceneFor = (name: WaterName): WaterScene => WATER_SCENES[name];
