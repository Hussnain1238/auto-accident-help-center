"use client";

import { useCallback, useRef, useState } from "react";

export default function AccordionItem({
  question,
  answer,
  defaultOpen,
}: {
  question: string;
  answer: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(!!defaultOpen);
  const bodyRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback(() => setOpen((o) => !o), []);

  return (
    <div className="rounded-card border border-border bg-white shadow-cta overflow-hidden">
      <button
        type="button"
        onClick={toggle}
        className="w-full cursor-pointer px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="flex items-center gap-3 text-[15px] text-text">
          <span
            className="text-primary font-bold text-[18px] w-4 shrink-0 transition-transform duration-300"
            style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          >
            +
          </span>
          <span>{question}</span>
        </span>
      </button>
      <div
        ref={bodyRef}
        style={{
          maxHeight: open ? (bodyRef.current ? bodyRef.current.scrollHeight + "px" : "500px") : "0px",
          transition: "max-height 0.35s ease",
          overflow: "hidden",
        }}
      >
        <div className="px-5 pb-4 text-[14px] leading-relaxed text-text/90">
          {answer}
        </div>
      </div>
    </div>
  );
}
