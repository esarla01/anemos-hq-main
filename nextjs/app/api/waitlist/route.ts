import { NextResponse } from 'next/server';

// The Google Apps Script web app that writes submissions to the Google Sheet.
// Override with GOOGLE_SCRIPT_URL in .env if the deployment URL changes.
const SCRIPT_URL =
  process.env.GOOGLE_SCRIPT_URL ||
  'https://script.google.com/macros/s/AKfycbxE4wheJzN_T7tQPtvp6Etznwu_tk9auDMhrrD9STU1uNc3xIsMvqM_bQAn4N-BFfVE/exec';

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }

  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  if (!email) {
    return NextResponse.json({ ok: false, error: 'Email is required' }, { status: 400 });
  }

  try {
    // Forwarded server-side, so (unlike the browser) we can follow the
    // redirect and read the real response — no CORS restrictions apply.
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });

    if (!res.ok) {
      return NextResponse.json(
        { ok: false, error: `Upstream responded with ${res.status}` },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Waitlist submission failed:', err);
    return NextResponse.json({ ok: false, error: 'Submission failed' }, { status: 502 });
  }
}
