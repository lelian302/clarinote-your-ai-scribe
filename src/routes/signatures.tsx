import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Download, Printer } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/signatures")({
  head: () => ({ meta: [{ title: "Signatures — Clarinote" }] }),
  component: Signatures,
});

function Signatures() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [hasInk, setHasInk] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#0f172a";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawing.current = true;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    setHasInk(true);
  };
  const end = () => { drawing.current = false; };
  const clear = () => {
    const c = canvasRef.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHasInk(false);
    setConfirmed(false);
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <main className="flex-1 px-6 md:px-10 py-10 flex justify-center">
        <div className="w-full max-w-xl">
          <div className="bg-card rounded-2xl shadow-lg border border-border p-8">
            <h2 className="text-2xl font-bold text-navy">Provider Signature</h2>
            <p className="text-sm text-muted-foreground mt-1 mb-6">
              Sign below to authorize this clinical document.
            </p>
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={560}
                height={220}
                onPointerDown={start}
                onPointerMove={move}
                onPointerUp={end}
                onPointerLeave={end}
                className="w-full h-56 rounded-md border border-border bg-background touch-none"
              />
              {!hasInk && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                  Sign here using your mouse or finger
                </div>
              )}
            </div>

            <div className="mt-5 flex justify-between gap-3">
              <button onClick={clear} className="h-10 px-5 rounded-md text-sm text-muted-foreground hover:bg-muted">
                Clear Signature
              </button>
              <button
                onClick={() => setConfirmed(true)}
                disabled={!hasInk}
                className="h-10 px-6 rounded-md bg-navy text-navy-foreground font-medium text-sm hover:opacity-90 disabled:opacity-40"
              >
                Confirm Signature
              </button>
            </div>

            {confirmed && (
              <div className="mt-6 flex flex-col items-center animate-fade-up">
                <svg className="draw-check h-14 w-14" viewBox="0 0 52 52">
                  <circle cx="26" cy="26" r="24" fill="none" stroke="oklch(0.62 0.16 150)" strokeWidth="2" />
                  <path d="M14 27 l8 8 l16 -18" fill="none" stroke="oklch(0.62 0.16 150)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="mt-2 text-sm font-medium text-success">Signature confirmed</p>
                <div className="mt-5 flex flex-wrap gap-3 justify-center">
                  <button className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-navy text-navy-foreground font-medium hover:opacity-90 transition">
                    <Download className="h-4 w-4" /> Download Signed Form as PDF
                  </button>
                  <button className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-muted text-foreground font-medium hover:bg-muted/70 transition border border-border">
                    <Printer className="h-4 w-4" /> Print
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
