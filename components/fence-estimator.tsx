"use client";

import { useState } from "react";
import { MapPin, Ruler, Fence, ChevronDown, CheckCircle2, Info } from "lucide-react";

type Estimate = {
  feet: number;
  gates: number;
  fenceType: string;
  height: string;
  low: number;
  high: number;
};

const FENCE_TYPES = [
  { value: "25", label: "Wood Privacy", perFt: "$25/ft", description: "Classic & natural" },
  { value: "35", label: "Vinyl", perFt: "$35/ft", description: "Low-maintenance" },
  { value: "18", label: "Chain Link", perFt: "$18/ft", description: "Affordable & durable" },
  { value: "45", label: "Aluminum", perFt: "$45/ft", description: "Elegant & rust-free" },
];

const HEIGHT_OPTIONS = [
  { value: "1", label: "4 ft", description: "Decorative / garden" },
  { value: "1.15", label: "6 ft", description: "Standard privacy" },
  { value: "1.3", label: "8 ft", description: "Maximum privacy" },
];

export default function FenceEstimator() {
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [selectedType, setSelectedType] = useState("25");
  const [selectedHeight, setSelectedHeight] = useState("1");
  const [error, setError] = useState("");

  const calculateEstimate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const form = new FormData(e.currentTarget);
    const feet = Number(form.get("feet"));
    const gates = Number(form.get("gates") ?? 0);
    const typeCost = Number(selectedType);
    const heightFactor = Number(selectedHeight);

    const fenceTypeObj = FENCE_TYPES.find((t) => t.value === selectedType);
    const heightObj = HEIGHT_OPTIONS.find((h) => h.value === selectedHeight);

    if (!feet || feet <= 0) {
      setError("Please enter a valid fence length greater than 0.");
      return;
    }

    const gateCost = gates * 250;
    const total = feet * typeCost * heightFactor + gateCost;

    setEstimate({
      feet,
      gates,
      fenceType: fenceTypeObj?.label ?? "",
      height: heightObj?.label ?? "",
      low: Math.round(total),
      high: Math.round(total * 1.15),
    });

    // Scroll to result
    setTimeout(() => {
      document.getElementById("estimate-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background py-10 px-4">
      {/* Header */}
      <header className="max-w-2xl mx-auto mb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-3 py-1 rounded-full mb-4">
          <Fence size={14} />
          <span>Free Instant Estimate</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground text-balance leading-tight mb-2">
          Fence Installation Calculator
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Get a quick cost estimate for your fencing project in seconds. No sign-up required.
        </p>
      </header>

      <main className="max-w-2xl mx-auto space-y-4">
        {/* Form Card */}
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          {/* Card header strip */}
          <div className="bg-primary px-6 py-4">
            <h2 className="text-primary-foreground font-semibold text-lg">Project Details</h2>
            <p className="text-primary-foreground/70 text-sm">Fill in the fields below to generate your estimate.</p>
          </div>

          <form onSubmit={calculateEstimate} className="p-6 space-y-6">
            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-foreground mb-1">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-primary" />
                  Property Address <span className="text-muted-foreground font-normal">(optional)</span>
                </span>
              </label>
              <input
                id="address"
                type="text"
                name="address"
                placeholder="123 Main St, City, State"
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
            </div>

            {/* Fence Length */}
            <div>
              <label htmlFor="feet" className="block text-sm font-semibold text-foreground mb-1">
                <span className="flex items-center gap-1.5">
                  <Ruler size={14} className="text-primary" />
                  Fence Length <span className="text-muted-foreground font-normal">(linear feet)</span>
                </span>
              </label>
              <div className="relative">
                <input
                  id="feet"
                  type="number"
                  name="feet"
                  placeholder="e.g. 200"
                  min={1}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition pr-10"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium">ft</span>
              </div>
              {error && (
                <p className="mt-1.5 text-destructive text-xs flex items-center gap-1">
                  <Info size={12} /> {error}
                </p>
              )}
            </div>

            {/* Fence Type */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Fence Type</label>
              <div className="grid grid-cols-2 gap-2">
                {FENCE_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setSelectedType(type.value)}
                    className={`rounded-lg border px-4 py-3 text-left transition-all ${
                      selectedType === type.value
                        ? "border-primary bg-primary/8 ring-1 ring-primary"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="text-sm font-semibold text-foreground">{type.label}</span>
                      {selectedType === type.value && (
                        <CheckCircle2 size={14} className="text-primary" />
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{type.description}</span>
                      <span className="text-xs font-medium text-primary">{type.perFt}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Fence Height */}
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Fence Height</label>
              <div className="grid grid-cols-3 gap-2">
                {HEIGHT_OPTIONS.map((h) => (
                  <button
                    key={h.value}
                    type="button"
                    onClick={() => setSelectedHeight(h.value)}
                    className={`rounded-lg border px-3 py-3 text-center transition-all ${
                      selectedHeight === h.value
                        ? "border-primary bg-primary/8 ring-1 ring-primary"
                        : "border-border bg-background hover:border-primary/40"
                    }`}
                  >
                    <div className="text-sm font-bold text-foreground">{h.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{h.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Gates */}
            <div>
              <label htmlFor="gates" className="block text-sm font-semibold text-foreground mb-1">
                <span className="flex items-center gap-1.5">
                  <Fence size={14} className="text-primary" />
                  Number of Gates
                  <span className="text-muted-foreground font-normal text-xs ml-1">($250 each)</span>
                </span>
              </label>
              <div className="relative">
                <select
                  id="gates"
                  name="gates"
                  defaultValue="1"
                  className="w-full appearance-none rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition pr-8"
                >
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n === 0 ? "No gates" : n === 1 ? "1 gate" : `${n} gates`}
                    </option>
                  ))}
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg py-3 px-6 text-sm transition-all active:scale-[0.99]"
            >
              Calculate My Estimate
            </button>
          </form>
        </div>

        {/* Result */}
        {estimate && (
          <div
            id="estimate-result"
            className="bg-card rounded-2xl border border-primary/30 shadow-sm overflow-hidden"
          >
            <div className="bg-primary/8 border-b border-primary/20 px-6 py-4 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-primary" />
              <h2 className="font-semibold text-foreground">Estimated Project Cost</h2>
            </div>

            <div className="p-6 space-y-4">
              {/* Summary chips */}
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 font-medium">
                  {estimate.feet} linear ft
                </span>
                <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 font-medium">
                  {estimate.fenceType}
                </span>
                <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 font-medium">
                  {estimate.height} high
                </span>
                <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 font-medium">
                  {estimate.gates === 0 ? "No gates" : `${estimate.gates} ${estimate.gates === 1 ? "gate" : "gates"}`}
                </span>
              </div>

              {/* Price range */}
              <div className="bg-primary/8 rounded-xl px-6 py-5 text-center">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Estimated Range</p>
                <p className="text-4xl font-bold text-foreground">
                  ${estimate.low.toLocaleString()}
                  <span className="text-2xl text-muted-foreground mx-2">–</span>
                  ${estimate.high.toLocaleString()}
                </p>
              </div>

              {/* Disclaimer */}
              <p className="text-xs text-muted-foreground flex items-start gap-1.5 leading-relaxed">
                <Info size={12} className="mt-0.5 shrink-0" />
                This estimate is based on average material and labor costs. Final pricing is subject to an on-site inspection and may vary based on terrain, permits, and local market conditions.
              </p>
            </div>
          </div>
        )}

        {/* Trust badges */}
        <div className="grid grid-cols-3 gap-3 pb-4">
          {[
            { label: "Licensed & Insured", sub: "All crews vetted" },
            { label: "Free Site Visit", sub: "No obligation quote" },
            { label: "5-Year Warranty", sub: "On all installs" },
          ].map((badge) => (
            <div key={badge.label} className="bg-card border border-border rounded-xl p-3 text-center">
              <p className="text-xs font-semibold text-foreground text-balance">{badge.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{badge.sub}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
