import { env } from "@/env";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const deepseekKey = env.DEEPSEEK_API_KEY;
  void deepseekKey; // ensures env guard runs until DeepSeek integration is wired

  const form = await req.formData();
  const file = form.get("file") as File | null;
  if (!file) {
    return NextResponse.json({ error: "Missing file" }, { status: 400 });
  }

  // TODO: Stream to DeepSeek OCR. For now, return a fake payload.
  const text = `Sample extracted text from ${file.name}. Replace with DeepSeek OCR response.`;

  // Optionally forward to ingest endpoint.
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL ?? ""}/api/ingest`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  }).catch(() => {});

  return NextResponse.json({ message: "Text extracted", text });
}
