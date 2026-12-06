import type { ComponentProps } from "react";
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      {...props}
      className={`mx-auto w-full max-w-[1200px] px-5 md:px-8 lg:px-12 ${className}`}
    />
  );
}
