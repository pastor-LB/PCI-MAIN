"use client";

import { useEffect, useRef } from "react";

// Constant Contact "Website Newsletter Sign-up" inline form.
// Sign-ups go straight to the "PCI Newsletter" list in Constant Contact.
const CTCT_ACCOUNT = "202c39c584c1b28187589f24ce18a955";
const CTCT_FORM_ID = "2129e589-f283-4565-860b-f4607ae8f9e8";
const CTCT_SCRIPT_SRC = "https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js";

declare global {
  interface Window {
    _ctct_m?: string;
  }
}

export default function ConstantContactForm() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window._ctct_m = CTCT_ACCOUNT;
    // Load (or re-run) Constant Contact's widget so it fills in the form,
    // including after moving between pages without a full page load.
    // Constant Contact's widget only draws forms the first time it loads, so
    // clear it out first; otherwise the form is blank when a visitor comes
    // back to this page from another one.
    Reflect.deleteProperty(window, "SignUpFormWidget");
    Reflect.deleteProperty(window, "ctctOnLoadCallback");
    document.getElementById("signupScript")?.remove();
    const script = document.createElement("script");
    script.id = "signupScript";
    script.src = CTCT_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // The form appears a moment after the page loads, which pushes the page
    // down. If the visitor came here from a "Subscribe" link (#newsletter),
    // scroll to the form again once it has appeared so they land on it.
    const container = containerRef.current;
    if (!container || window.location.hash !== "#newsletter") return;
    const observer = new MutationObserver(() => {
      if (container.childElementCount > 0) {
        observer.disconnect();
        window.setTimeout(() => {
          document.getElementById("newsletter")?.scrollIntoView({ block: "start" });
        }, 300);
      }
    });
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return <div ref={containerRef} className="ctct-inline-form" data-form-id={CTCT_FORM_ID} />;
}
