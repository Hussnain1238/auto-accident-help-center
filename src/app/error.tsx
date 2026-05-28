"use client";

import Link from "next/link";
import PageShell from "@/components/layout/PageShell";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <PageShell>
      <section className="bg-white py-20">
        <div className="container-x text-center">
          <h1 className="font-bold text-text" style={{ fontSize: "clamp(36px, 6vw, 56px)", lineHeight: 1.1 }}>
            Something went wrong
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-text/70">
            An unexpected error occurred. Please try again, or return to the homepage.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={() => reset()} className="btn">
              Try again
            </button>
            <Link href="/" className="btn !bg-[#2d2f36] hover:!bg-[#1e2025]">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
