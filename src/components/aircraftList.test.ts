import { describe, expect, test } from "vitest";
import {
  addAircraft,
  editAircraft,
  fieldMessage,
  profileGlides,
  removeAircraft,
  startingAircraft,
  type Aircraft,
} from "./aircraftList";

describe("aircraft list", () => {
  test("opens comparing Example 9:1 and Example 12:1", () => {
    expect(startingAircraft().map((aircraft) => aircraft.name)).toEqual([
      "Example 9:1",
      "Example 12:1",
    ]);
  });

  test("gives a new aircraft the first colour not already in use", () => {
    // The examples use Blue and Orange, the first two colours in the set.
    expect(addAircraft(startingAircraft()).at(-1)?.colour.name).toBe("Pink");
  });

  test("starts the colour set again once every colour is in use", () => {
    // Six colours: aircraft 7 repeats the first, Blue, and aircraft 8 the second, Orange.
    let list: Aircraft[] = startingAircraft();
    for (let count = list.length; count < 8; count++) list = addAircraft(list);
    expect(list.slice(6).map((aircraft) => aircraft.colour.name)).toEqual([
      "Blue",
      "Orange",
    ]);
  });

  test("removes only the chosen aircraft", () => {
    const [first, second] = startingAircraft();
    expect(removeAircraft([first, second], first.id)).toEqual([second]);
  });

  test("edits only the chosen aircraft", () => {
    const [first, second] = startingAircraft();
    expect(
      editAircraft([first, second], second.id, { glideRatio: "11" }),
    ).toEqual([first, { ...second, glideRatio: "11" }]);
  });
});

describe("field messages", () => {
  test("says a starting altitude can't be below 0 ft MSL", () => {
    expect(fieldMessage("startAltitudeFt", "-500")).toBe(
      "Starting altitude can't be below 0 ft MSL.",
    );
  });

  test("says a glide ratio can't be 0 or below", () => {
    expect(fieldMessage("glideRatio", "0")).toBe(
      "Glide ratio can't be 0 or below.",
    );
  });

  test("says a best-glide speed can't be 0 or below", () => {
    expect(fieldMessage("bestGlideSpeedKt", "-65")).toBe(
      "Best-glide speed can't be 0 or below.",
    );
  });
});

describe("field messages for text that is not a number", () => {
  test("asks for the starting altitude as a number", () => {
    expect(fieldMessage("startAltitudeFt", "3,000")).toBe(
      "Type the starting altitude as a number.",
    );
  });
});

describe("glides on the profile", () => {
  test("draws Example 12:1 gliding 36,000 ft from 3,000 ft in its colour", () => {
    // AFH p. 3-21: 3,000 ft above flat terrain × 12 = 36,000 ft; Orange is #c2410c in light mode.
    const [, example12To1] = startingAircraft();
    expect(profileGlides([example12To1])).toEqual([
      {
        name: "Example 12:1",
        startAltitudeFt: 3000,
        glideDistanceFt: 36_000,
        colour: "#c2410c",
      },
    ]);
  });

  test("leaves out an aircraft whose glide ratio is 0", () => {
    const [example9To1, example12To1] = startingAircraft();
    const glides = profileGlides([
      example9To1,
      { ...example12To1, glideRatio: "0" },
    ]);
    expect(glides.map((glide) => glide.name)).toEqual(["Example 9:1"]);
  });

  test("leaves out an aircraft starting at 0 ft, which has no glide to draw", () => {
    const [example9To1] = startingAircraft();
    expect(profileGlides([{ ...example9To1, startAltitudeFt: "0" }])).toEqual(
      [],
    );
  });

  test("names an aircraft with a blank name Unnamed aircraft", () => {
    const [example9To1] = startingAircraft();
    expect(profileGlides([{ ...example9To1, name: " " }])[0]?.name).toBe(
      "Unnamed aircraft",
    );
  });
});
