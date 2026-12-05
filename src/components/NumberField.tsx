import { useId } from "react";

interface NumberFieldProps {
  label: string;
  unit: string;
  value: string;
  message: string | null;
  onChange: (value: string) => void;
}

// A text field rather than type="number", so whatever is typed stays in the field while it is fixed.
export function NumberField({
  label,
  unit,
  value,
  message,
  onChange,
}: NumberFieldProps) {
  const inputId = useId();
  const messageId = useId();
  return (
    <div className="number-field">
      <label htmlFor={inputId}>{label}</label>
      <div className="number-field-input">
        <input
          id={inputId}
          type="text"
          inputMode="decimal"
          value={value}
          aria-invalid={message !== null}
          aria-describedby={message === null ? undefined : messageId}
          onChange={(event) => {
            onChange(event.target.value);
          }}
        />
        <span>{unit}</span>
      </div>
      {message === null ? null : (
        <p id={messageId} className="field-message">
          {message}
        </p>
      )}
    </div>
  );
}
