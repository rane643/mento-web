"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <header className="w-full border-b bg-white/70 backdrop-blur">
      <div className="container-base flex h-14 items-center justify-between">
        <Link href="/" className="font-semibold text-brand-800">
          Mento
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/upload" className="hover:text-brand-700">
            Upload
          </Link>
          <Link href="/study" className="hover:text-brand-700">
            Study
          </Link>
          <a
            href="https://github.com/yourorg/mento"
            target="_blank"
            rel="noreferrer"
            className="text-slate-500"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
