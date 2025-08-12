"use client";
import { useState } from "react";
import Search from "@/components/Search";
import { Metric } from "@/components/Metric";
import TrendChart from "@/components/TrendChart";
import { clFetch } from "@/lib/fetchCoreLogic";

type PropertySnapshot = {
  address: string;
  bedrooms?: number;
  bathrooms?: number;
  landSizeSqm?: number;
  lastSalePrice?: number;
  lastSaleDate?: string;
  avm?: { value: number; confidence: string };
};

type SuburbMetrics = {
  suburb: string;
  state: string;
  medianPrice: number;
  daysOnMarket: number;
  clearanceRatePct?: number;
  trend: { month: string; median: number }[];
};

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [snap, setSnap] = useState<PropertySnapshot | null>(null);
  const [subs, setSubs] = useState<SuburbMetrics | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSelect(s: { id: string; label: string; type: "address" | "suburb" }) {
    setError(null);
    setLoading(true);
    setSnap(null);
    setSubs(null);
    try {
      if (s.type === "address") {
        const detail = await clFetch<PropertySnapshot>("/property/v1/detail", { id: s.id });
        setSnap(detail);
        const sm = await clFetch<SuburbMetrics>("/market/v1/suburb-metrics", { id: s.id });
        setSubs(sm);
      } else {
        const sm = await clFetch<SuburbMetrics>("/market/v1/suburb-metrics", { suburbId: s.id });
        setSubs(sm);
      }
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally { setLoading(false); }
  }

  const title = "Property Insights (Mock Data)";

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">
          <span className="text-brand-700">{title}</span>
        </h1>
        <p className="mt-1 text-slate-600">
          Search Bondi or Manly and view mock market insights with colourful UI. No API keys required.
        </p>
      </header>

      <Search onSelect={handleSelect} />

      {loading && <div className="mt-6 text-slate-600">Loading data…</div>}
      {error && <div className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</div>}

      {snap && (
        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="md:col-span-4 card p-4">
            <div className="text-sm text-slate-500">Address</div>
            <div className="text-xl font-semibold">{snap.address}</div>
          </div>
          <Metric label="Bedrooms" value={snap.bedrooms?.toString() ?? "—"} />
          <Metric label="Bathrooms" value={snap.bathrooms?.toString() ?? "—"} />
          <Metric label="Land size" value={snap.landSizeSqm ? `${snap.landSizeSqm} m²` : "—"} />
          <Metric
            label="Last sale"
            value={snap.lastSalePrice ? `$${snap.lastSalePrice.toLocaleString()}` : "—"}
            footnote={snap.lastSaleDate ? new Date(snap.lastSaleDate).toLocaleDateString() : undefined}
          />
          <Metric
            label="Current AVM"
            value={snap.avm?.value ? `$${snap.avm.value.toLocaleString()}` : "—"}
            footnote={snap.avm?.confidence ? `Confidence: ${snap.avm.confidence}` : undefined}
          />
        </section>
      )}

      {subs && (
        <section className="mt-10 space-y-6">
          <div className="card p-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="text-sm text-slate-500">Suburb</div>
                <div className="text-xl font-semibold">{subs.suburb}, {subs.state}</div>
              </div>
              <div className="flex gap-3">
                <div className="text-right">
                  <div className="text-sm text-slate-500">Median price</div>
                  <div className="text-lg font-semibold">${subs.medianPrice.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500">Days on market</div>
                  <div className="text-lg font-semibold">{subs.daysOnMarket} days</div>
                </div>
                {typeof subs.clearanceRatePct === "number" && (
                  <div className="text-right">
                    <div className="text-sm text-slate-500">Clearance rate</div>
                    <div className="text-lg font-semibold">{subs.clearanceRatePct}%</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <TrendChart
            labels={subs.trend.map(t => t.month)}
            seriesLabel="12‑month median price trend"
            data={subs.trend.map(t => t.median)}
          />
        </section>
      )}

      {!loading && !snap && !subs && !error && (
        <section className="mt-10">
          <div className="card p-6">
            <h2 className="text-lg font-semibold">Try a search</h2>
            <p className="mt-1 text-slate-600">
              Type Bondi or Manly, or enter 12 Example St to load the mock data.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}