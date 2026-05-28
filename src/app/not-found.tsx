import Link from "next/link";
import PageShell from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <section className="bg-white py-20">
        <div className="container-x text-center">
          <h1 className="font-bold text-text" style={{ fontSize: "clamp(48px, 8vw, 96px)", lineHeight: 1 }}>
            404
          </h1>
          <p className="mt-4 text-[20px] font-semibold text-text">
            Page not found
          </p>
          <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-text/70">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
          </p>
          <Link href="/" className="btn mt-8 inline-flex">
            Back to Home
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
