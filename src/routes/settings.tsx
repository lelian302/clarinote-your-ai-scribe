import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — Clarinote" }] }),
  component: () => (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <h2 className="text-3xl font-bold text-navy">Settings</h2>
        <p className="mt-2 text-sm text-muted-foreground">Clinic profile, providers, and security preferences.</p>
      </main>
    </div>
  ),
});
