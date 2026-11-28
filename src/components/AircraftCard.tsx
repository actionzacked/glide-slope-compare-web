import { useState } from "react";
import { aircraftColours } from "../scene/aircraftColours";
import {
  displayName,
  fieldMessage,
  glideFor,
  glideInputFields,
  glideInputKeys,
  type Aircraft,
  type AircraftChanges,
} from "./aircraftList";
import { formatGlideDistance, formatGlideTime, formatSinkRate } from "./format";
import { Icon } from "./Icon";
import { NumberField } from "./NumberField";

interface AircraftCardProps {
  aircraft: Aircraft;
  onEdit: (changes: AircraftChanges) => void;
  onRemove: () => void;
}

export function AircraftCard({
  aircraft,
  onEdit,
  onRemove,
}: AircraftCardProps) {
  const [colourPickerOpen, setColourPickerOpen] = useState(false);
  const name = displayName(aircraft);
  const glideResult = glideFor(aircraft);

  return (
    <article className="aircraft-card" aria-label={name}>
      <div className="aircraft-card-header">
        <button
          type="button"
          aria-label={`Details for ${name}`}
          aria-expanded={!aircraft.collapsed}
          onClick={() => {
            onEdit({ collapsed: !aircraft.collapsed });
          }}
        >
          <Icon name={aircraft.collapsed ? "chevronRight" : "chevronDown"} />
        </button>
        <button
          type="button"
          className="colour-button"
          style={{ backgroundColor: aircraft.colour.lightModeHex }}
          aria-label={`Colour for ${name}: ${aircraft.colour.name}`}
          aria-expanded={colourPickerOpen}
          onClick={() => {
            setColourPickerOpen(!colourPickerOpen);
          }}
        />
        {aircraft.collapsed ? (
          <p className="aircraft-card-summary">
            <span>{name}</span>
            <span>{formatGlideDistance(glideResult.glideDistanceFt)}</span>
          </p>
        ) : (
          <input
            className="aircraft-name"
            type="text"
            aria-label="Name"
            value={aircraft.name}
            onChange={(event) => {
              onEdit({ name: event.target.value });
            }}
          />
        )}
        <button type="button" aria-label={`Remove ${name}`} onClick={onRemove}>
          <Icon name="trash" />
        </button>
      </div>
      {colourPickerOpen ? (
        <fieldset className="colour-picker">
          <legend>Colour</legend>
          {aircraftColours.map((colour) => (
            <label key={colour.name}>
              <input
                type="radio"
                name={`colour-${String(aircraft.id)}`}
                checked={colour === aircraft.colour}
                onChange={() => {
                  onEdit({ colour });
                }}
              />
              <span
                className="colour-swatch"
                style={{ backgroundColor: colour.lightModeHex }}
              />
              {colour.name}
            </label>
          ))}
        </fieldset>
      ) : null}
      {aircraft.collapsed ? null : (
        <>
          {glideInputKeys.map((key) => (
            <NumberField
              key={key}
              label={glideInputFields[key].label}
              unit={glideInputFields[key].unit}
              value={aircraft[key]}
              message={fieldMessage(key, aircraft[key])}
              onChange={(value) => {
                onEdit({ [key]: value });
              }}
            />
          ))}
          <dl>
            <dt>Glide distance</dt>
            <dd>{formatGlideDistance(glideResult.glideDistanceFt)}</dd>
            <dt>Glide time</dt>
            <dd>{formatGlideTime(glideResult.glideTimeS)}</dd>
            <dt>Sink rate</dt>
            <dd>{formatSinkRate(glideResult.sinkRateFpm)}</dd>
          </dl>
        </>
      )}
    </article>
  );
}
