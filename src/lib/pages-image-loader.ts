/**
 * Image loader for the static GitHub Pages build: no optimisation server, so serve the
 * file as-is under the base path. `width` is accepted (and appended) so Next treats it as used.
 */
export default function pagesImageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}
