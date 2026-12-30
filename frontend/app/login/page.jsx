import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">Sign In to ContractLens</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">
          This is the placeholder Login route for ContractLens. In Week 6, email/password
          authentication with JWT Auth (Owner and Reviewer roles) will be wired up here.
        </p>
      </main>
      <Footer />
    </div>
  );
}
