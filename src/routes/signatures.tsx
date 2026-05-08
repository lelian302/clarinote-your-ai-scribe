import { createFileRoute } from "@tanstack/react-router";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/signatures")({
  head: () => ({ meta: [{ title: "Signatures — Clarinote" }] }),
  component: () => (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-8">
        <h2 className="text-3xl font-bold text-navy">Signatures</h2>
        <p className="mt-2 text-sm text-muted-foreground">Saved provider signatures used to sign approved forms.</p>
      </main>
    </div>
  ),
});
