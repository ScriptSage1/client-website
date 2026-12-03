/** Serialise structured data for a <script type="application/ld+json"> tag, escaping "<" so the content can never close the tag. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\u003c") };
}
