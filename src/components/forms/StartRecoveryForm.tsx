"use client";

import { useCallback, useState } from "react";

export default function StartRecoveryForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = useCallback((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  }, []);

  return (
    <div className="rounded-card bg-white p-6 shadow-cta">
      <h3 className="text-[22px] font-bold text-text">Start Your Recovery</h3>
      <p className="mt-1 text-[13px] text-text/70">Free benefits check · No referral required</p>
      <form
        className="mt-4 space-y-3"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="w-full rounded border border-border px-3 py-2.5 text-[14px] text-text outline-none focus:border-primary"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            className="w-full rounded border border-border px-3 py-2.5 text-[14px] text-text outline-none focus:border-primary"
          />
        </div>
        <textarea
          name="message"
          placeholder="Anything we should know?"
          rows={3}
          className="w-full rounded border border-border px-3 py-2.5 text-[14px] text-text outline-none focus:border-primary resize-none"
        />
        <button type="submit" className="btn w-full justify-center">
          {sent ? "Sent! We'll be in touch." : "Submit Form"}
        </button>
      </form>
      <p className="mt-3 text-[11px] leading-snug text-text/60">
        Submitting this form does not create a patient-provider relationship.
        We&rsquo;ll call you to confirm details.
      </p>
    </div>
  );
}
