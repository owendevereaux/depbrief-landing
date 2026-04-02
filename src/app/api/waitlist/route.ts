import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";

const DATA_FILE = path.join(process.cwd(), "waitlist.json");

function loadEmails(): string[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
    }
  } catch {}
  return [];
}

function saveEmails(emails: string[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(emails, null, 2));
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = (body.email ?? "").trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Try Resend if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "DepBrief <noreply@depbrief.dev>",
          to: [email],
          subject: "You're on the DepBrief waitlist",
          html: `<p>Thanks for signing up! We'll be in touch when early access opens.</p>`,
        }),
      });
    } catch {
      // fall through to file storage
    }
  }

  const emails = loadEmails();
  if (!emails.includes(email)) {
    emails.push(email);
    saveEmails(emails);
  }

  return NextResponse.json({ ok: true });
}
