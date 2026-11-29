import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Authentic geometric Vertex V path extracted verbatim from Vertex-Panel public/favicon.svg */
export const VERTEX_LOGO_PATH =
  "m9.164 19.504 41.027-.035c5.563-.008 16.586-.36 21.66.191 2.993 4.883 8.012 16.746 10.778 22.567l25.086 53.34 8.629 18.25c1.562 3.351 4.015 9.035 5.773 12.07 8.57.164 18.934.62 27.29-.508 4.398-.598 9.769-15.317 11.566-19.258l13.425-29.246c1.942-4.184 3.895-9.008 6.036-13.023 6.039-.473 15.566-.145 21.918-.137l36.91.027c-7.653 16.188-14.82 32.664-22.446 48.785-1.152 2.778-4.566 10.387-6.207 12.653-4.093.492-11.168.261-15.445.246l-26.574-.114c-5.285-.019-14.778-1.41-17.598 3.782-2.734 5.031-5.066 10.754-7.36 16.054l-15.058 34.008c-1.765 3.95-5.816 13.711-7.887 17.035-1.425.133-2.878.18-4.308.172-9.137-.05-18.363.153-27.488-.074-3.106-5.809-5.79-12.16-8.48-18.2l-11.122-24.683-43.676-95.96c-1.547-3.368-16.988-37.067-16.968-37.65Zm0 0";

export function VertexMark({
  className,
  ...props
}: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 245.25 214.5"
      fill="currentColor"
      aria-hidden="true"
      className={cn("inline-block shrink-0", className)}
      {...props}
    >
      <path fill="currentColor" d={VERTEX_LOGO_PATH} />
    </svg>
  );
}

export function VertexBoltIcon({
  className,
  ...props
}: ComponentProps<"svg">) {
  return (
    <VertexMark
      className={cn("h-4 w-4 text-bolts", className)}
      {...props}
    />
  );
}

export function VertexLogo({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-accent text-accent-contrast shadow-[0_0_24px_-4px_var(--v-glow-primary)] transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <VertexMark className="h-4 w-4" />
      </span>
      <span className="flex items-baseline gap-1.5 leading-none tracking-[-0.03em]">
        <span className="text-[15.5px] font-semibold text-current">Vertex</span>
        {!compact && (
          <span className="text-[15.5px] font-normal opacity-65">Nodes</span>
        )}
      </span>
    </span>
  );
}
