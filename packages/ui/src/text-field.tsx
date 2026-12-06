import type { ComponentProps } from "react";
export type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};
export function TextField({
  id,
  label,
  hint,
  error,
  className = "",
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const description =
    [
      describedBy,
      hint ? `${id}-hint` : undefined,
      error ? `${id}-error` : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-medium">
        {label}
        {props.required ? " (required)" : ""}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-text-secondary">
          {hint}
        </p>
      )}
      <input
        {...props}
        id={id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={description}
        className={`min-h-12 w-full rounded-control border border-border-control bg-surface-card px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring ${className}`}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-status-error">
          {error}
        </p>
      )}
    </div>
  );
}
