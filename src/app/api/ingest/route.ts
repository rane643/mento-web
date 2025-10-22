import { NextRequest, NextResponse } from "next/server";

let MEMO_STORE = "";

export async function POST(req: NextRequest) {
  const { text } = await req.json();
  MEMO_STORE = text || "";
  return NextResponse.json({ ok: true, size: MEMO_STORE.length });
}

export async function GET() {
  return NextResponse.json({ text: MEMO_STORE });
}
