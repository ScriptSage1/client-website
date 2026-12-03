/**
 * Original Ramanalayas ornaments. Drawn for this project (no third-party artwork).
 * Cherry blossom petals carry the small notch at the tip that distinguishes sakura.
 */
import type { SVGProps } from "react";

/** One sakura petal pointing up, base at (0,0), tip near y = -40. */
const PETAL = "M0 0C-13-7-19-26-8-39.5L0-34.5 8-39.5C19-26 13-7 0 0Z";

type Props = SVGProps<SVGSVGElement> & { title?: string };

export function Blossom({ title, ...props }: Props) {
  return (
    <svg viewBox="-50 -50 100 100" aria-hidden={title ? undefined : true} role={title ? "img" : undefined} {...props}>
      {title ? <title>{title}</title> : null}
      <g fill="currentColor">
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={PETAL} transform={`rotate(${r})`} />
        ))}
      </g>
      <circle r="6.5" fill="var(--blossom-heart, #fbf7f3)" />
      <g fill="var(--blossom-stamen, #9b4f62)">
        {[0, 72, 144, 216, 288].map((r) => (
          <circle key={r} r="1.9" cx="0" cy="-11" transform={`rotate(${r + 36})`} />
        ))}
      </g>
    </svg>
  );
}

/** The brand emblem: a blossom set inside a slender arch. */
export function Emblem({ title = "Ramanalayas", ...props }: Props) {
  return (
    <svg viewBox="0 0 64 80" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} {...props}>
      {title ? <title>{title}</title> : null}
      <path
        d="M6 78V30a26 26 0 0 1 52 0v48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <g transform="translate(32 40) scale(0.42)" fill="currentColor">
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={PETAL} transform={`rotate(${r})`} />
        ))}
      </g>
      <circle cx="32" cy="40" r="2.6" fill="var(--blossom-heart, #fbf7f3)" />
      <path d="M14 78h36" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** A loose blossom branch for corners. Decorative only. */
export function Branch(props: SVGProps<SVGSVGElement>) {
  const flowers: [number, number, number, number][] = [
    // x, y, scale, rotation
    [118, 40, 0.34, 10],
    [176, 66, 0.26, -20],
    [70, 96, 0.22, 30],
    [214, 30, 0.2, 5],
    [146, 112, 0.18, -40],
  ];
  return (
    <svg viewBox="0 0 260 160" aria-hidden {...props}>
      <path
        d="M-4 8C40 22 74 44 104 52s58 6 86 22 44 30 72 30M104 52c-12 18-22 34-34 44M150 60c4-14 22-28 64-30M176 70c-10 18-20 30-30 42"
        fill="none"
        stroke="var(--branch, #8a6a62)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <g fill="var(--leaf, #a9b5a0)">
        <path d="M204 82c10-6 22-6 30 0-9 6-20 6-30 0Z" />
        <path d="M60 30c6-9 16-12 26-9-6 8-16 11-26 9Z" />
      </g>
      {flowers.map(([x, y, s, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d={PETAL} transform={`rotate(${a})`} fill={i % 2 ? "var(--petal-b, #e9b8c5)" : "var(--petal-a, #f2cfd8)"} />
          ))}
          <circle r="7" fill="var(--heart, #fbf7f3)" />
          <circle r="3" fill="var(--stamen, #c88f9c)" />
        </g>
      ))}
      <g fill="var(--petal-b, #e9b8c5)">
        <circle cx="96" cy="72" r="5" />
        <circle cx="236" cy="52" r="4" />
      </g>
    </svg>
  );
}

/** A single loose petal for the drifting accent. */
export function Petal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-20 -42 40 44" aria-hidden {...props}>
      <path d={PETAL} fill="currentColor" />
    </svg>
  );
}

/** Thin rule with a small blossom at its centre. */
export function Divider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 text-dusty ${className}`} aria-hidden>
      <span className="h-px flex-1 bg-current opacity-50" />
      <Blossom className="size-4" />
      <span className="h-px flex-1 bg-current opacity-50" />
    </div>
  );
}

/** Very light repeating petal pattern for backgrounds (data URI, ~600 bytes). */
export const petalPattern =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cg fill='%23e9b8c5' fill-opacity='.28'%3E%3Cpath d='M30 40c-5-3-7-10-3-15l3 2 3-2c4 5 2 12-3 15z' transform='rotate(-20 30 32)'/%3E%3Cpath d='M92 96c-4-2-6-8-2-12l2 2 2-2c4 4 2 10-2 12z' transform='rotate(35 92 90)'/%3E%3C/g%3E%3C/svg%3E\")";

/**
 * Hairline botanical sprig: one arching stem, leaves and three outline blossoms.
 * Drawn as strokes so it reads like an engraved textile print, not a clip-art flower.
 */
export function LineSprig({ className = "", strokeWidth = 1.1 }: { className?: string; strokeWidth?: number }) {
  const bloom = (x: number, y: number, s: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <path key={a} d={PETAL} transform={`rotate(${a})`} />
      ))}
      <circle r="5" />
    </g>
  );
  return (
    <svg viewBox="0 0 220 320" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="M110 318C104 250 92 196 70 150S36 70 52 14" />
      <path d="M96 236c22-10 48-8 70 6M84 188c-20-6-40-2-58 10M74 156c18-16 40-22 62-18M60 104c-14-8-30-8-44 0" />
      <path d="M166 242c-6 10-18 14-30 10 4-12 16-16 30-10ZM26 198c4 10 14 16 26 14-2-12-14-18-26-14ZM136 138c-4 10-14 16-26 14 2-12 14-18 26-14ZM16 104c6 8 16 12 26 8-4-10-16-14-26-8Z" />
      {bloom(52, 14, 0.42, 12)}
      {bloom(92, 60, 0.3, -18)}
      {bloom(30, 52, 0.24, 30)}
    </svg>
  );
}

/** Repeating block-print style border (small booti between dots), used as a section rule. */
export function BootiBorder({ className = "" }: { className?: string }) {
  return (
    <svg className={className} height="14" width="100%" aria-hidden>
      <defs>
        <pattern id="booti" width="28" height="14" patternUnits="userSpaceOnUse">
          <path d="M14 2c2.5 2.5 2.5 7.5 0 10-2.5-2.5-2.5-7.5 0-10ZM9 7c2.5-1.6 7.5-1.6 10 0-2.5 1.6-7.5 1.6-10 0Z" fill="currentColor" />
          <circle cx="1" cy="7" r="1.1" fill="currentColor" />
          <circle cx="27" cy="7" r="1.1" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="14" fill="url(#booti)" />
    </svg>
  );
}
