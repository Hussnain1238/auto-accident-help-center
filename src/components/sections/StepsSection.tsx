import { steps } from "@/data/steps";

/**
 * "Injured After an Accident? Here's What to Do" — entire section is wrapped
 * in a white rounded card with a soft outer shadow (matches the live site's
 * boxed-card treatment).
 */
export default function StepsSection() {
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container-x">
        <div className="mx-auto max-w-6xl rounded-card bg-white px-6 py-10 shadow-cta md:px-12 md:py-14">
          <h2
            className="text-center font-bold text-text"
            style={{ fontSize: "clamp(22px, 2.8vw, 28px)" }}
          >
            Injured After an Accident? Here&rsquo;s What to Do
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.number} className="flex flex-col items-center text-center">
                <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full bg-primary text-white">
                  <span className="text-base font-semibold leading-none">{s.number}</span>
                </div>
                <h4 className="mt-5 text-[18px] font-semibold text-text">{s.title}</h4>
                <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-text">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
