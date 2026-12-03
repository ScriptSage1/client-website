import { displayPrice, formatINR, isApproxPrice, type Product } from "@/lib/catalog";

/** Price label. Estimated or conflicting prices carry a quiet "approx." marker. */
export function PriceTag({ product, size = "sm" }: { product: Product; size?: "sm" | "lg" }) {
  const price = displayPrice(product);
  const big = size === "lg";
  if (price === null) return <span className="text-[0.9rem] font-medium text-rose-ink">Ask for price</span>;
  return (
    <span className={`tabular-nums ${big ? "text-[1.6rem] font-semibold tracking-tight text-ink" : "text-[0.95rem] font-semibold text-ink"}`}>
      {formatINR(price)}
      {isApproxPrice(product) ? <span className={`ml-1.5 font-normal text-ink-soft ${big ? "text-sm" : "text-[0.75rem]"}`}>approx.</span> : null}
    </span>
  );
}
