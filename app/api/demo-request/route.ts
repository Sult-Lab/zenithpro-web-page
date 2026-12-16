import { NextResponse } from "next/server";
import { BUSINESS_TYPES } from "@/lib/businessTypes";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: real people never fill this hidden field in.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const business = clean(body.business, 160);
  const type = clean(body.type, 80);
  const phone = clean(body.phone, 30);
  const email = clean(body.email, 160);
  const notes = clean(body.notes, 1000);

  if (!name || !business || phone.length < 7 || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 422 });
  }
  if (!(BUSINESS_TYPES as readonly string[]).includes(type)) {
    return NextResponse.json({ error: "invalid_type" }, { status: 422 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  const res = await fetch(`${url}/rest/v1/demo_requests`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name,
      business_name: business,
      business_type: type,
      phone,
      email,
      notes: notes || null,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "save_failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
