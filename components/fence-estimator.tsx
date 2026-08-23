"use client";

import { useState } from "react";
import { Ruler, Fence, ChevronDown, CheckCircle2, Info, Users } from "lucide-react";

type Estimate = {
  feet: number;
  gates: number;
  fenceType: string;
  height: string;
  supervisors: number;
  specialists: number;
  general: number;
  posts4x4: number;
  posts6x6: number;
  concrete: number;
  pickets: number;
  braces: number;
  removalEnabled: boolean;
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

const WORKER_TYPES = [
  { id: "supervisor", label: "Supervisor", pay: "$500/day", dailyRate: 500 },
  { id: "specialist", label: "Specialist", pay: "$350/day", dailyRate: 350 },
  { id: "general", label: "General Laborer", pay: "$200/day", dailyRate: 200 },
];

export default function FenceEstimator() {
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [selectedType, setSelectedType] = useState("25");
  const [selectedHeight, setSelectedHeight] = useState("1");
  const [supervisors, setSupervisors] = useState(0);
  const [specialists, setSpecialists] = useState(0);
  const [general, setGeneral] = useState(0);
  const [supervisorRate, setSupervisorRate] = useState(30);
  const [specialistRate, setSpecialistRate] = useState(20);
  const [generalRate, setGeneralRate] = useState(15);
  const [hoursWorked, setHoursWorked] = useState(8);
  const [posts4x4, setPosts4x4] = useState(0);
  const [posts4x4Price, setPosts4x4Price] = useState(12);
  const [posts6x6, setPosts6x6] = useState(0);
  const [posts6x6Price, setPosts6x6Price] = useState(18);
  const [concrete, setConcrete] = useState(0);
  const [concretePrice, setConcretePrice] = useState(8);
  const [pickets, setPickets] = useState(0);
  const [picketPrice, setPicketPrice] = useState(3);
  const [braces, setBraces] = useState(0);
  const [bracePrice, setBracePrice] = useState(8);
  const [removalEnabled, setRemovalEnabled] = useState(false);
  const [removalPrice, setRemovalPrice] = useState(500);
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
    const laborCost = (supervisors * supervisorRate + specialists * specialistRate + general * generalRate) * hoursWorked;
    const materialsCost = posts4x4 * posts4x4Price + posts6x6 * posts6x6Price + concrete * concretePrice + pickets * picketPrice + braces * bracePrice;
    const removalCost = removalEnabled ? removalPrice : 0;
    const total = feet * typeCost * heightFactor + gateCost + laborCost + materialsCost + removalCost;

    setEstimate({
      feet,
      gates,
      fenceType: fenceTypeObj?.label ?? "",
      height: heightObj?.label ?? "",
      supervisors,
      specialists,
      general,
      posts4x4,
      posts6x6,
      concrete,
      pickets,
      braces,
      removalEnabled,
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

            {/* Workers Section */}
            <div className="border-t border-border pt-6">
              <label className="block text-sm font-semibold text-foreground mb-4 flex items-center gap-1.5">
                <Users size={14} className="text-primary" />
                Crew Members & Hourly Rates
              </label>
              <div className="space-y-3 mb-4">
                {/* Supervisors */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="supervisors" className="block text-xs font-semibold text-foreground mb-1">
                      Supervisors
                    </label>
                    <input
                      type="number"
                      id="supervisors"
                      value={supervisors}
                      onChange={(e) => setSupervisors(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Rate ($/hr)
                    </label>
                    <input
                      type="number"
                      value={supervisorRate}
                      onChange={(e) => setSupervisorRate(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="75"
                    />
                  </div>
                </div>

                {/* Specialists */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="specialists" className="block text-xs font-semibold text-foreground mb-1">
                      Specialists
                    </label>
                    <input
                      type="number"
                      id="specialists"
                      value={specialists}
                      onChange={(e) => setSpecialists(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Rate ($/hr)
                    </label>
                    <input
                      type="number"
                      value={specialistRate}
                      onChange={(e) => setSpecialistRate(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="50"
                    />
                  </div>
                </div>

                {/* General Laborers */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="general" className="block text-xs font-semibold text-foreground mb-1">
                      General Labor
                    </label>
                    <input
                      type="number"
                      id="general"
                      value={general}
                      onChange={(e) => setGeneral(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Rate ($/hr)
                    </label>
                    <input
                      type="number"
                      value={generalRate}
                      onChange={(e) => setGeneralRate(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="30"
                    />
                  </div>
                </div>
              </div>

              {/* Hours Worked */}
              <div>
                <label htmlFor="hours" className="block text-sm font-semibold text-foreground mb-2">
                  Hours Worked
                </label>
                <input
                  type="number"
                  id="hours"
                  value={hoursWorked}
                  onChange={(e) => setHoursWorked(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  placeholder="8"
                  min={0}
                />
              </div>
            </div>

            {/* Materials Section */}
            <div className="border-t border-border pt-6">
              <label className="block text-sm font-semibold text-foreground mb-4 flex items-center gap-1.5">
                <Fence size={14} className="text-primary" />
                Materials & Supplies
              </label>
              <div className="space-y-3">
                {/* 4x4 Posts */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="posts4x4" className="block text-xs font-semibold text-foreground mb-1">
                      4x4 Posts
                    </label>
                    <input
                      type="number"
                      id="posts4x4"
                      value={posts4x4}
                      onChange={(e) => setPosts4x4(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Price Each
                    </label>
                    <input
                      type="number"
                      value={posts4x4Price}
                      onChange={(e) => setPosts4x4Price(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="12"
                    />
                  </div>
                </div>

                {/* 6x6 Posts */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="posts6x6" className="block text-xs font-semibold text-foreground mb-1">
                      6x6 Posts
                    </label>
                    <input
                      type="number"
                      id="posts6x6"
                      value={posts6x6}
                      onChange={(e) => setPosts6x6(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Price Each
                    </label>
                    <input
                      type="number"
                      value={posts6x6Price}
                      onChange={(e) => setPosts6x6Price(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="18"
                    />
                  </div>
                </div>

                {/* Concrete Bags */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="concrete" className="block text-xs font-semibold text-foreground mb-1">
                      Concrete Bags
                    </label>
                    <input
                      type="number"
                      id="concrete"
                      value={concrete}
                      onChange={(e) => setConcrete(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Price per Bag
                    </label>
                    <input
                      type="number"
                      value={concretePrice}
                      onChange={(e) => setConcretePrice(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="8"
                    />
                  </div>
                </div>

                {/* Pickets */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="pickets" className="block text-xs font-semibold text-foreground mb-1">
                      Pickets
                    </label>
                    <input
                      type="number"
                      id="pickets"
                      value={pickets}
                      onChange={(e) => setPickets(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Price Each
                    </label>
                    <input
                      type="number"
                      value={picketPrice}
                      onChange={(e) => setPicketPrice(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="3"
                    />
                  </div>
                </div>

                {/* Braces */}
                <div className="flex items-end gap-2">
                  <div className="flex-1">
                    <label htmlFor="braces" className="block text-xs font-semibold text-foreground mb-1">
                      Braces
                    </label>
                    <input
                      type="number"
                      id="braces"
                      value={braces}
                      onChange={(e) => setBraces(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="0"
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-semibold text-foreground mb-1">
                      Price Each
                    </label>
                    <input
                      type="number"
                      value={bracePrice}
                      onChange={(e) => setBracePrice(Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg border border-border bg-background px-3 py-2 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                      placeholder="8"
                    />
                  </div>
                </div>

                {/* Fence Removal */}
                <div className="border-t border-border/30 pt-3">
                  <div className="flex items-center gap-2 mb-3">
                    <input
                      type="checkbox"
                      id="removalEnabled"
                      checked={removalEnabled}
                      onChange={(e) => setRemovalEnabled(e.target.checked)}
                      className="w-4 h-4 rounded border-border bg-background cursor-pointer"
                    />
                    <label htmlFor="removalEnabled" className="text-sm font-semibold text-foreground cursor-pointer">
                      Include Fence Removal
                    </label>
                  </div>
                  {removalEnabled && (
                    <div>
                      <label className="block text-xs font-semibold text-foreground mb-2">
                        Removal Price
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
                        <input
                          type="number"
                          value={removalPrice}
                          onChange={(e) => setRemovalPrice(Math.max(0, Number(e.target.value)))}
                          className="w-full rounded-lg border border-border bg-background px-3 py-2 pl-7 text-center text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                          placeholder="500"
                        />
                      </div>
                    </div>
                  )}
                </div>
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
                {(estimate.supervisors + estimate.specialists + estimate.general > 0) && (
                  <span className="bg-muted text-muted-foreground rounded-full px-3 py-1 font-medium">
                    {estimate.supervisors + estimate.specialists + estimate.general} crew member{estimate.supervisors + estimate.specialists + estimate.general === 1 ? "" : "s"}
                  </span>
                )}
              </div>

              {/* Breakdown */}
              <div className="space-y-2 bg-secondary/30 rounded-lg p-4">
                <p className="text-xs font-semibold text-foreground uppercase tracking-wider mb-3">Cost Breakdown</p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Fence Material (${Number(selectedType)}/ft × {Number(selectedHeight).toFixed(2)} height)</span>
                  <span className="font-medium text-foreground">
                    ${(estimate.feet * Number(selectedType) * Number(selectedHeight)).toLocaleString()}
                  </span>
                </div>
                {estimate.gates > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Gates ({estimate.gates} × $250)</span>
                    <span className="font-medium text-foreground">${(estimate.gates * 250).toLocaleString()}</span>
                  </div>
                )}
                {estimate.posts4x4 > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">4x4 Posts ({estimate.posts4x4} × ${posts4x4Price})</span>
                    <span className="font-medium text-foreground">${(estimate.posts4x4 * posts4x4Price).toLocaleString()}</span>
                  </div>
                )}
                {estimate.posts6x6 > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">6x6 Posts ({estimate.posts6x6} × ${posts6x6Price})</span>
                    <span className="font-medium text-foreground">${(estimate.posts6x6 * posts6x6Price).toLocaleString()}</span>
                  </div>
                )}
                {estimate.concrete > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Concrete Bags ({estimate.concrete} × ${concretePrice})</span>
                    <span className="font-medium text-foreground">${(estimate.concrete * concretePrice).toLocaleString()}</span>
                  </div>
                )}
                {estimate.pickets > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Pickets ({estimate.pickets} × ${picketPrice})</span>
                    <span className="font-medium text-foreground">${(estimate.pickets * picketPrice).toLocaleString()}</span>
                  </div>
                )}
                {estimate.braces > 0 && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Braces ({estimate.braces} × ${bracePrice})</span>
                    <span className="font-medium text-foreground">${(estimate.braces * bracePrice).toLocaleString()}</span>
                  </div>
                )}
                {estimate.removalEnabled && (
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Fence Removal</span>
                    <span className="font-medium text-foreground">${removalPrice.toLocaleString()}</span>
                  </div>
                )}
                {(estimate.supervisors > 0 || estimate.specialists > 0 || estimate.general > 0) && (
                  <>
                    {estimate.supervisors > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">{estimate.supervisors} Supervisor{estimate.supervisors === 1 ? "" : "s"} @ ${supervisorRate}/hr × {hoursWorked}h</span>
                        <span className="font-medium text-foreground">${(estimate.supervisors * supervisorRate * hoursWorked).toLocaleString()}</span>
                      </div>
                    )}
                    {estimate.specialists > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">{estimate.specialists} Specialist{estimate.specialists === 1 ? "" : "s"} @ ${specialistRate}/hr × {hoursWorked}h</span>
                        <span className="font-medium text-foreground">${(estimate.specialists * specialistRate * hoursWorked).toLocaleString()}</span>
                      </div>
                    )}
                    {estimate.general > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-muted-foreground">{estimate.general} General Laborer{estimate.general === 1 ? "" : "s"} @ ${generalRate}/hr × {hoursWorked}h</span>
                        <span className="font-medium text-foreground">${(estimate.general * generalRate * hoursWorked).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="border-t border-border/50 pt-2 flex justify-between items-center text-sm font-semibold">
                      <span className="text-foreground">Labor Total</span>
                      <span className="text-foreground">${(estimate.supervisors * supervisorRate * hoursWorked + estimate.specialists * specialistRate * hoursWorked + estimate.general * generalRate * hoursWorked).toLocaleString()}</span>
                    </div>
                  </>
                )}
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
