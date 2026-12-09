import { NextResponse } from "next/server";
import { volunteerSchema } from "@/lib/validations";
import { SITE } from "@/lib/constants";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = volunteerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.issues }, { status: 400 });
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ success: true });
  }

  const { firstName, lastName } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.EMAIL_TO ?? SITE.email;

  if (apiKey) {
    try {
      const { Resend } = await import("resend");
      const resend = new Resend(apiKey);
      const send = async (opts: Parameters<typeof resend.emails.send>[0]) => {
        const { error } = await resend.emails.send(opts);
        if (error) console.error("Resend rejected email", error);
      };
      await send({
        from: process.env.EMAIL_FROM ?? "PCI Website <noreply@parkcityinitiative.org>",
        to: emailTo,
        subject: `New Volunteer Application — ${firstName} ${lastName}`,
        text: JSON.stringify(parsed.data, null, 2),
      });
    } catch (error) {
      console.error("Resend email failed", error);
    }
  } else {
    console.log("New volunteer application (no RESEND_API_KEY configured):", parsed.data);
  }

  // Also add the application as a row in the Volunteer Applications Google Sheet.
  const sheetUrl = process.env.SHEETS_WEBHOOK_URL;
  if (sheetUrl) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { honeypot, ...application } = parsed.data;
      const res = await fetch(sheetUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ ...application, submittedAt: new Date().toISOString() }),
        redirect: "follow",
      });
      const text = await res.text();
      if (!res.ok || !text.includes('"ok":true')) {
        console.error("Google Sheet rejected volunteer application", res.status, text.slice(0, 200));
      }
    } catch (error) {
      console.error("Google Sheet update failed", error);
    }
  }

  return NextResponse.json({ success: true });
}
