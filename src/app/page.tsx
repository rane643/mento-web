export default function Home() {
  return (
    <section className="grid gap-6">
      <div className="card p-8">
        <h1 className="text-3xl font-bold tracking-tight text-brand-800">
          Welcome to Mento
        </h1>
        <p className="mt-2 text-slate-600">
          Upload class materials or pick a topic. Mento generates focused
          questions to move you toward proficiency.
        </p>
        <div className="mt-6 flex gap-3">
          <a
            href="/upload"
            className="inline-flex rounded-xl bg-brand-700 px-4 py-2 text-white"
          >
            Get started
          </a>
          <a className="inline-flex rounded-xl border px-4 py-2" href="/study">
            Try Study Mode
          </a>
        </div>
      </div>
    </section>
  );
}
