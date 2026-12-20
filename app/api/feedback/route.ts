import { NextResponse } from "next/server";
import { feedbackSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed", issues: parsed.error.issues }, { status: 400 });
  }

  if (parsed.data.honeypot) {
    return NextResponse.json({ success: true });
  }

  // Add the comment as a row in the PCI Shopper Feedback Google Sheet.
  const sheetUrl = process.env.SHEETS_WEBHOOK_URL;
  if (!sheetUrl) {
    console.log("New shopper feedback (no SHEETS_WEBHOOK_URL configured):", parsed.data);
    return NextResponse.json({ success: true });
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { honeypot, ...feedback } = parsed.data;
    const res = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        ...feedback,
        okToShare: feedback.okToShare === true,
        form: "feedback",
        submittedAt: new Date().toISOString(),
      }),
      redirect: "follow",
    });
    const text = await res.text();
    if (!res.ok || !text.includes('"ok":true')) {
      console.error("Google Sheet rejected feedback", res.status, text.slice(0, 200));
      return NextResponse.json({ error: "Could not save feedback" }, { status: 502 });
    }
  } catch (error) {
    console.error("Google Sheet update failed", error);
    return NextResponse.json({ error: "Could not save feedback" }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
