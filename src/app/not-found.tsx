import Link from "next/link";
import { Blossom } from "@/components/brand/ornaments";

export default function NotFound() {
  return (
    <div className="container-page grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <Blossom className="mx-auto size-10 text-blush" />
        <h1 className="mt-6 text-[2.4rem] text-ink md:text-[3rem]">This page has moved on</h1>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">The piece may have sold out or the link may be old. The collection has everything that&apos;s current.</p>
        <Link href="/shop" className="btn btn-primary mt-8">Browse the collection</Link>
      </div>
    </div>
  );
}
