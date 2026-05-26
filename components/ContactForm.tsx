"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success";

/**
 * "Get in Touch" contact form. The live site posts via Elementor Forms;
 * we provide a client-side, no-op submit handler that simulates a successful
 * send (POST endpoint not exposed in the static cache). Inputs match the
 * live form fields: Name, Phone, Email, Message + Send Message button.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    // No real endpoint; resolve after a short delay so the UX feels real.
    setTimeout(() => setStatus("success"), 600);
  }

  return (
    <div>
      <h2 className="font-bold text-text" style={{ fontSize: "clamp(24px, 2.8vw, 30px)" }}>
        Get in Touch
      </h2>
      <p className="mt-2 text-[14px] text-text/70">Usually we will respond in 24 hours</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-4">
        <Input name="name" placeholder="Name" required />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input name="phone" type="tel" placeholder="Phone" required />
          <Input name="email" type="email" placeholder="Email" required />
        </div>
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          className="w-full rounded-card border border-border bg-white px-4 py-3 text-[14px] text-text outline-none transition focus:border-primary"
        />
        <button
          type="submit"
          className="btn w-full justify-center"
          disabled={status === "submitting"}
        >
          {status === "submitting"
            ? "Sending..."
            : status === "success"
              ? "Sent! We'll be in touch."
              : "Send Message"}
        </button>
      </form>
    </div>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={[
        "w-full rounded-card border border-border bg-white px-4 py-3 text-[14px] text-text outline-none transition focus:border-primary",
        props.className ?? "",
      ].join(" ")}
    />
  );
}
