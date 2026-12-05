// Each shade keeps at least 3:1 contrast with its mode's sky, the WCAG minimum for lines.
export const aircraftColours = [
  { name: "Blue", lightModeHex: "#1d4ed8", darkModeHex: "#7cb4ff" },
  { name: "Orange", lightModeHex: "#c2410c", darkModeHex: "#fb923c" },
  { name: "Pink", lightModeHex: "#be185d", darkModeHex: "#f472b6" },
  { name: "Teal", lightModeHex: "#0f766e", darkModeHex: "#2dd4bf" },
  { name: "Purple", lightModeHex: "#7e22ce", darkModeHex: "#c4a1ff" },
  { name: "Yellow", lightModeHex: "#8a6100", darkModeHex: "#facc15" },
] as const;

export type AircraftColour = (typeof aircraftColours)[number];
