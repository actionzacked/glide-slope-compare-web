import { convertSpeed } from "./units";

// Comparisons are written as "not above 0" so a value that is not a number gives no result too.

// The one statement of which inputs give a glide; the aircraft panel's messages follow it too.
export const isValidInput = {
  startAltitudeFt: (altitudeFt: number) => altitudeFt >= 0,
  glideRatio: (ratio: number) => ratio > 0,
  bestGlideSpeedKt: (speedKt: number) => speedKt > 0,
};

// Flat terrain at 0 ft MSL, so the starting altitude is the altitude above the terrain.
export function glideDistanceFt(startAltitudeFt: number, glideRatio: number) {
  if (!(
    isValidInput.startAltitudeFt(startAltitudeFt) &&
    isValidInput.glideRatio(glideRatio)
  )) {
    return null;
  }
  // AFH p. 3-21: glide distance = altitude above the terrain × glide ratio.
  return startAltitudeFt * glideRatio;
}

export function glideTimeS(glideDistanceFt: number, bestGlideSpeedKt: number) {
  if (!isValidInput.bestGlideSpeedKt(bestGlideSpeedKt)) return null;
  // PHAK p. 16-11: time = distance ÷ speed, with distance along the ground as pilots are taught.
  return glideDistanceFt / convertSpeed(bestGlideSpeedKt, "kt", "ft/s");
}

export function sinkRateFpm(bestGlideSpeedKt: number, glideRatio: number) {
  if (!(
    isValidInput.bestGlideSpeedKt(bestGlideSpeedKt) &&
    isValidInput.glideRatio(glideRatio)
  )) {
    return null;
  }
  // GFH p. 5-10: glide ratio = best-glide speed ÷ sink rate, rearranged.
  return convertSpeed(bestGlideSpeedKt / glideRatio, "kt", "fpm");
}

export interface GlideInputs {
  startAltitudeFt: number;
  glideRatio: number;
  bestGlideSpeedKt: number;
}

export function glide({
  startAltitudeFt,
  glideRatio,
  bestGlideSpeedKt,
}: GlideInputs) {
  const distanceFt = glideDistanceFt(startAltitudeFt, glideRatio);
  return {
    glideDistanceFt: distanceFt,
    glideTimeS:
      distanceFt === null ? null : glideTimeS(distanceFt, bestGlideSpeedKt),
    sinkRateFpm:
      distanceFt === null ? null : sinkRateFpm(bestGlideSpeedKt, glideRatio),
  };
}
