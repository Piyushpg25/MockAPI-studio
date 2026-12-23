import { useSelector } from "react-redux";
import PageHeader from "../components/shared/PageHeader";

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  return (
    <main className="min-h-screen bg-ivory px-6 py-8 sm:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <PageHeader
          eyebrow="Workspace / Overview"
          title="Overview"
          description="Welcome back. Here's your API workspace."
        />

        <section className="rounded-xl border border-mist bg-paper p-6">
          <h2 className="font-display text-lg font-semibold text-obsidian">
            Welcome, {user?.name || "Developer"}
          </h2>

          <p className="mt-2 text-sm text-stone">
            Your MockAPI Studio dashboard is ready.
          </p>

          <p className="mt-4 font-mono text-xs text-stone">{user?.email}</p>
        </section>
      </div>
    </main>
  );
}
