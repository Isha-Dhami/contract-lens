import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const features = [
  {
    title: "Agreement Vault",
    description:
      "Store and filter client or vendor contracts by client name, project value, status, and renewal dates.",
    actionLabel: "View Vault",
    actionHref: "/dashboard",
  },
  {
    title: "AI Clause-Risk Analyzer",
    description:
      "Paste contract text to get a plain-English summary and flag risky payment, IP, or termination clauses.",
    actionLabel: "Try Analyzer",
    actionHref: "/analyze",
  },
  {
    title: "Milestone & Audit History",
    description:
      "Track payment milestones, upcoming deadlines, and past AI review reports across agreement versions.",
    actionLabel: "Sign In",
    actionHref: "/login",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Core Capabilities</h2>
            <p className="mt-1 text-sm text-slate-600">
              Everything freelancers and small agencies need to manage agreements safely.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {features.map((item) => (
              <Card
                key={item.title}
                title={item.title}
                description={item.description}
                actionLabel={item.actionLabel}
                actionHref={item.actionHref}
              />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
