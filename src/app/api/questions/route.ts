import { env } from "@/env";
import { NextResponse } from "next/server";

export async function POST() {
  const openaiKey = env.OPENAI_API_KEY;
  void openaiKey; // placeholder until OpenAI client integration lands

  // TODO: Replace with OpenAI API call using MEMO_STORE context.
  const question =
    "Define photosynthesis and explain why chlorophyll is essential.";
  return NextResponse.json({ question });
}
