import { createFileRoute, Link } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Notes — Clarinote" }] }),
  component: () => (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <h2 className="text-3xl font-bold text-navy">Notes</h2>
        <p className="mt-2 text-sm text-muted-foreground">Your generated clinical notes.</p>
        <Link to="/note" className="inline-flex mt-6 items-center h-11 px-6 rounded-md bg-navy text-navy-foreground font-semibold">
          Open latest note
        </Link>
      </main>
    </div>
  ),
});
