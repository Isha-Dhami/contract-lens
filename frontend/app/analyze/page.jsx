import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AnalyzePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Disclaimer:</strong> AI clause-risk analysis is for informational purposes only
          and does not constitute legal advice.
        </div>
        <h1 className="text-3xl font-bold text-slate-900">AI Clause-Risk Analyzer</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This is the placeholder Analyze route for ContractLens. In Week 7, I will paste
          contract text here and use the Gemini API to generate a plain-English summary and flag
          high-risk clauses.
        </p>
      </main>
      <Footer />
    </div>
  );
}
