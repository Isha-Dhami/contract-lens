import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-slate-900">ContractLens</p>
            <p className="mt-1 text-xs text-slate-500">
              AI-generated insights are for informational purposes only and do not constitute legal
              advice.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <Link href="/" className="hover:text-slate-900">
              Home
            </Link>
            <Link href="/dashboard" className="hover:text-slate-900">
              Dashboard
            </Link>
            <Link href="/analyze" className="hover:text-slate-900">
              Analyze
            </Link>
            <Link href="/login" className="hover:text-slate-900">
              Login
            </Link>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 ContractLens. Built by Isha Dhami.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Isha-Dhami/contract-lens" target="_blank" rel="noreferrer" className="hover:text-slate-800">
              GitHub
            </a>
            <span>LinkedIn</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
