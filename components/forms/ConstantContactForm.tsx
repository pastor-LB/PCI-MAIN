"use client";

import { useEffect } from "react";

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
  useEffect(() => {
    window._ctct_m = CTCT_ACCOUNT;
    // Load (or re-run) Constant Contact's widget so it fills in the form,
    // including after moving between pages without a full page load.
    document.getElementById("signupScript")?.remove();
    const script = document.createElement("script");
    script.id = "signupScript";
    script.src = CTCT_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return <div className="ctct-inline-form" data-form-id={CTCT_FORM_ID} />;
}
