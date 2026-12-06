import type { ComponentProps } from "react";
export type ButtonProps = ComponentProps<"button"> & { busy?: boolean };
export function Button({
  type = "button",
  busy = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={`min-h-12 rounded-control bg-action-primary px-6 py-3 text-white hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {children}
    </button>
  );
}
