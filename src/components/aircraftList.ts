import { glide, isValidInput, type GlideInputs } from "../glide/glide";
import type { Glide } from "../scene/buildScene";
import { aircraftColours, type AircraftColour } from "../scene/aircraftColours";

// Fields hold the text as typed, so a half-typed or invalid value is kept while the user fixes it.
export interface Aircraft {
  id: number;
  name: string;
  glideRatio: string;
  bestGlideSpeedKt: string;
  startAltitudeFt: string;
  colour: AircraftColour;
  collapsed: boolean;
}

export type AircraftChanges = Partial<Omit<Aircraft, "id">>;

type GlideInputKey = keyof GlideInputs;

// In card order; speed is in kt until the units setting arrives (#55).
export const glideInputFields: Record<
  GlideInputKey,
  { label: string; unit: string }
> = {
  glideRatio: { label: "Glide ratio", unit: ":1" },
  bestGlideSpeedKt: { label: "Best-glide speed", unit: "kt" },
  startAltitudeFt: { label: "Starting altitude", unit: "ft MSL" },
};

export const glideInputKeys = Object.keys(glideInputFields) as GlideInputKey[];

// Made-up stand-ins so the app works before the cited aircraft presets arrive; not real aircraft.
export function startingAircraft(): [Aircraft, Aircraft] {
  return [
    {
      id: 1,
      name: "Example 9:1",
      glideRatio: "9",
      bestGlideSpeedKt: "65",
      startAltitudeFt: "3000",
      colour: aircraftColours[0],
      collapsed: false,
    },
    {
      id: 2,
      name: "Example 12:1",
      glideRatio: "12",
      bestGlideSpeedKt: "70",
      startAltitudeFt: "3000",
      colour: aircraftColours[1],
      collapsed: false,
    },
  ];
}

// A new aircraft starts blank, for the user to type in their own aircraft's figures.
export function addAircraft(list: Aircraft[]): Aircraft[] {
  const timesUsed = (colour: AircraftColour) =>
    list.filter((aircraft) => aircraft.colour === colour).length;
  // The least-used colour, earliest in the set, so colours repeat only once all are taken.
  const colour = aircraftColours.reduce((best, candidate) =>
    timesUsed(candidate) < timesUsed(best) ? candidate : best,
  );
  return [
    ...list,
    {
      id: Math.max(0, ...list.map((aircraft) => aircraft.id)) + 1,
      name: `Aircraft ${String(list.length + 1)}`,
      glideRatio: "",
      bestGlideSpeedKt: "",
      startAltitudeFt: "",
      colour,
      collapsed: false,
    },
  ];
}

export function removeAircraft(list: Aircraft[], id: number) {
  return list.filter((aircraft) => aircraft.id !== id);
}

export function editAircraft(
  list: Aircraft[],
  id: number,
  changes: AircraftChanges,
) {
  return list.map((aircraft) =>
    aircraft.id === id ? { ...aircraft, ...changes } : aircraft,
  );
}

// A blank field reads as not a number, so it gives no result rather than a glide from 0.
function parseField(text: string) {
  return text.trim() === "" ? Number.NaN : Number(text);
}

// A blank field gets no message: it is waiting to be filled in, not wrong.
export function fieldMessage(key: GlideInputKey, text: string) {
  const value = parseField(text);
  if (text.trim() === "" || isValidInput[key](value)) return null;
  const { label, unit } = glideInputFields[key];
  if (Number.isNaN(value)) {
    return `Type the ${label.toLowerCase()} as a number.`;
  }
  return isValidInput[key](0)
    ? `${label} can't be below 0 ${unit}.`
    : `${label} can't be 0 or below.`;
}

// A blank name still gets a label, so every line on the profile carries a name.
export function displayName(aircraft: Aircraft) {
  return aircraft.name.trim() === "" ? "Unnamed aircraft" : aircraft.name;
}

function glideInputs(aircraft: Aircraft): GlideInputs {
  return {
    startAltitudeFt: parseField(aircraft.startAltitudeFt),
    glideRatio: parseField(aircraft.glideRatio),
    bestGlideSpeedKt: parseField(aircraft.bestGlideSpeedKt),
  };
}

export function glideFor(aircraft: Aircraft) {
  return glide(glideInputs(aircraft));
}

// Light mode is the only appearance until the appearance setting arrives (#55).
export function profileGlides(list: Aircraft[]): Glide[] {
  return list.flatMap((aircraft) => {
    const inputs = glideInputs(aircraft);
    const { glideDistanceFt } = glide(inputs);
    // A glide of 0 ft has no line to draw and would leave the profile with no width to scale to.
    if (glideDistanceFt === null || glideDistanceFt === 0) return [];
    return [
      {
        name: displayName(aircraft),
        startAltitudeFt: inputs.startAltitudeFt,
        glideDistanceFt,
        colour: aircraft.colour.lightModeHex,
      },
    ];
  });
}
