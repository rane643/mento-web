"use client";

import { useState } from "react";

export default function UploadDropzone() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<string>("");

  async function handleSubmit() {
    if (!file) return;
    setStatus("Uploading...");
    const body = new FormData();
    body.append("file", file);

    const res = await fetch("/api/ocr", { method: "POST", body });
    const data = await res.json();
    setStatus(data.message ?? "Done");
  }

  return (
    <div className="card p-8">
      <input
        type="file"
        accept="application/pdf,image/*"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        className="block w-full"
      />
      <button
        onClick={handleSubmit}
        className="mt-4 rounded-xl bg-brand-700 px-4 py-2 text-white disabled:opacity-50"
        disabled={!file}
      >
        Extract text
      </button>
      {status && <p className="mt-3 text-sm text-slate-600">{status}</p>}
    </div>
  );
}
