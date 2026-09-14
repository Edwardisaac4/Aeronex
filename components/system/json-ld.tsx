/**
 * Structured data as a plain `<script type="application/ld+json">`, per the installed Next.js
 * guide — `next/script` is for executable JavaScript and this is not that.
 *
 * `<` is escaped to its unicode form because `JSON.stringify` does not sanitise strings that
 * could close the script tag.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
