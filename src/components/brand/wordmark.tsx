import { Emblem } from "./ornaments";

/**
 * Text wordmark: "Ramanalayas" in Bodoni Moda with the arch emblem.
 * Live text so it stays crisp and readable by screen readers. `tone` switches it for dark grounds.
 */
export function Wordmark({
  size = "md",
  showEmblem = true,
  tone = "dark",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  showEmblem?: boolean;
  tone?: "dark" | "light";
  className?: string;
}) {
  const text = { sm: "text-[1.4rem]", md: "text-[1.55rem] md:text-[1.75rem]", lg: "text-[2.6rem] md:text-[3.4rem]" }[size];
  const mark = { sm: "h-7", md: "h-8 md:h-9", lg: "h-14 md:h-16" }[size];
  const light = tone === "light";
  return (
    <span className={`inline-flex items-end gap-2.5 leading-none ${className}`}>
      {showEmblem ? (
        <Emblem
          className={`${mark} w-auto shrink-0 transition-colors duration-300 ${light ? "text-champagne" : "text-wine"}`}
          title=""
          style={{ ["--blossom-heart" as string]: light ? "#3a121d" : "#f8f2ea" }}
        />
      ) : null}
      <span
        translate="no"
        className={`font-display ${text} font-[450] tracking-[0.005em] transition-colors duration-300 ${light ? "text-ivory" : "text-wine"}`}
        style={{ lineHeight: 0.95 }}
      >
        Ramanalayas
      </span>
    </span>
  );
}
