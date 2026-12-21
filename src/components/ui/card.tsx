import * as React from "react";

export function Card({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-2xl bg-white border border-slate-200/80 shadow-[0_8px_30px_rgb(8,38,83,0.05)] ${className}`}
      {...props}
    />
  );
}
