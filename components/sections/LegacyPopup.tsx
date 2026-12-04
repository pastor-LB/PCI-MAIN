"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const KEY = "pci-legacy-popup-dismissed";

export default function LegacyPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={close}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legacy-popup-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white text-center shadow-2xl"
      >
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-3 top-3 rounded-full p-1.5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
        >
          <X size={20} />
        </button>
        <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark px-6 pb-6 pt-8 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
            2027 Legacy of Hope
          </p>
          <h2 id="legacy-popup-title" className="mt-3 font-heading text-2xl font-bold sm:text-3xl">
            Make your year-end donation count.
          </h2>
        </div>
        <div className="px-6 pb-7 pt-6">
          <p className="text-brand-charcoal">
            <Link href="/legacy-of-hope" onClick={close} className="font-semibold text-brand-purple underline">
              Click here
            </Link>{" "}
            to learn more about our &ldquo;Legacy of Hope&rdquo; campaign.
          </p>
          <Link
            href="/legacy-of-hope"
            onClick={close}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-brand-gold px-8 py-3 font-bold uppercase tracking-wide text-brand-purple-dark transition-colors hover:bg-brand-gold-light"
          >
            Learn More
          </Link>
          <button onClick={close} className="mt-4 block w-full text-sm text-brand-gray underline">
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}
