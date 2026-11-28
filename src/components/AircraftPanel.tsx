import { useRef } from "react";
import { flushSync } from "react-dom";
import { AircraftCard } from "./AircraftCard";
import {
  addAircraft,
  editAircraft,
  removeAircraft,
  type Aircraft,
} from "./aircraftList";
import { Icon } from "./Icon";

interface AircraftPanelProps {
  aircraftList: Aircraft[];
  onChange: (aircraftList: Aircraft[]) => void;
}

export function AircraftPanel({ aircraftList, onChange }: AircraftPanelProps) {
  const addButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <aside className="panel" aria-label="Aircraft">
      {aircraftList.map((aircraft) => (
        <AircraftCard
          key={aircraft.id}
          aircraft={aircraft}
          onEdit={(changes) => {
            onChange(editAircraft(aircraftList, aircraft.id, changes));
          }}
          onRemove={() => {
            // The pressed button leaves with its card, so focus moves to Add aircraft to keep keyboard users' place.
            flushSync(() => {
              onChange(removeAircraft(aircraftList, aircraft.id));
            });
            addButtonRef.current?.focus();
          }}
        />
      ))}
      <button
        ref={addButtonRef}
        type="button"
        className="add-aircraft"
        onClick={() => {
          onChange(addAircraft(aircraftList));
        }}
      >
        <Icon name="plus" />
        Add aircraft
      </button>
      <p className="note">
        Example 9:1 and Example 12:1 are made-up aircraft for trying the app,
        not real ones.
      </p>
    </aside>
  );
}
