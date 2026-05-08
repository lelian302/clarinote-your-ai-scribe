import { createFileRoute, Link } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/sessions")({
  head: () => ({ meta: [{ title: "Sessions — Clarinote" }] }),
  component: () => (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <h2 className="text-3xl font-bold text-navy">Sessions</h2>
        <p className="mt-2 text-sm text-muted-foreground">All recorded patient sessions.</p>
        <Link to="/session" className="inline-flex mt-6 items-center h-11 px-6 rounded-md bg-navy text-navy-foreground font-semibold">
          Begin New Session
        </Link>
      </main>
    </div>
  ),
});
