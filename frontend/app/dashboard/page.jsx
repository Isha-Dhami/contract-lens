import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Agreement Vault Dashboard</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This is the placeholder Dashboard route for ContractLens. In upcoming weeks, your saved
          client agreements, payment milestones, and renewal statuses from Neon PostgreSQL will
          appear here.
        </p>
      </main>
      <Footer />
    </div>
  );
}
