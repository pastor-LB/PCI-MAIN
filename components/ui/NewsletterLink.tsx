"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

// Link to the newsletter sign-up form on the homepage. On the homepage itself
// it scrolls straight to the form, which works the same in every browser.
export default function NewsletterLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    const section = document.getElementById("newsletter");
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "/#newsletter");
  }

  return (
    <Link href="/#newsletter" className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
