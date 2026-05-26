/**
 * Small helper used inside service-detail intro paragraphs. The live site
 * wraps the word "NovaMed" in a Google share URL (e.g. share.google/XYZ).
 * Each detail page may use a different URL.
 */
export function NovaMedShareLink({
  href,
  children = "NovaMed",
}: {
  href: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[#c44545] hover:underline"
    >
      {children}
    </a>
  );
}

/** Inline link used in the disclaimer line below each FAQ accordion. */
export function ServicesLink({ children = "medical evaluation and treatment" }: { children?: React.ReactNode }) {
  return (
    <a href="/services" className="text-primary hover:underline">
      {children}
    </a>
  );
}
