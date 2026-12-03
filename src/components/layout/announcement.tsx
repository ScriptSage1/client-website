import { site } from "@/config/site";
import { Blossom } from "@/components/brand/ornaments";

export function Announcement() {
  return (
    <div className="bg-wine-deep text-ivory/85">
      <p className="container-page flex min-h-9 items-center justify-center gap-2 py-1.5 text-center text-[0.8rem] leading-snug tracking-[0.01em] sm:text-sm">
        <Blossom className="hidden size-3.5 shrink-0 text-champagne sm:block" style={{ ["--blossom-heart" as string]: "#3b2730" }} />
        <span className="sm:hidden">{site.announcementShort}</span>
        <span className="hidden sm:inline">{site.announcement}</span>
      </p>
    </div>
  );
}
