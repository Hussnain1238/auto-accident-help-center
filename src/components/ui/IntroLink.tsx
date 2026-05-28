import Link from "next/link";

/**
 * Inline brand-name highlight used in service-detail intro paragraphs.
 * Renders as plain bold text (no link).
 */
export function BrandHighlight({
  href: _href,
  children = "Auto Accident Help Center",
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  return <span className="font-semibold">{children}</span>;
}

/** Inline link used in the disclaimer line below each FAQ accordion. */
export function ServicesLink({ children = "medical evaluation and treatment" }: { children?: React.ReactNode }) {
  return (
    <Link href="/services" className="text-primary hover:underline">
      {children}
    </Link>
  );
}
