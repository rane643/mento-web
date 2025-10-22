"use client";

import { useState } from "react";

export function QuizCard() {
  const [question, setQuestion] = useState<string>("");
  const [answer, setAnswer] = useState<string>("");
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    const res = await fetch("/api/questions", { method: "POST" });
    const data = await res.json();
    setQuestion(data.question);
    setAnswer("");
    setLoading(false);
  }

  return (
    <div className="card p-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-brand-800">
          Practice Question
        </h3>
        <button
          onClick={generate}
          className="rounded-xl border px-3 py-1"
          disabled={loading}
        >
          {loading ? "Thinking..." : "New question"}
        </button>
      </div>
      <p className="min-h-16 text-slate-800">
        {question || "Click New question to begin."}
      </p>
      <textarea
        className="mt-4 w-full rounded-xl border p-3"
        rows={4}
        placeholder="Type your answer..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />
    </div>
  );
}
