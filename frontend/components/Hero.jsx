import Link from "next/link";

export default function Hero() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between md:py-20">
        <div className="max-w-2xl space-y-5">
          <span className="inline-block rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700">
            Built for Freelancers &amp; Small Agencies
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Review Client Contracts Before You Sign.
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            ContractLens helps you organize client agreements, track payment milestones, and spot
            risky clauses in plain English using AI.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/analyze"
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Analyze a Contract
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Open Agreement Vault
            </Link>
          </div>
        </div>

        <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Sample Clause Alert
          </p>
          <p className="mt-2 text-sm font-semibold text-slate-900">
            Net-90 Payment Term Detected
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Payment is due 90 days after invoice approval. Consider negotiating Net-15 or Net-30
            with a 50% upfront milestone.
          </p>
        </div>
      </div>
    </section>
  );
}
