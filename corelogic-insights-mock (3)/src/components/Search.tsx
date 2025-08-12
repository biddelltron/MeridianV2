"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { clFetch } from "@/lib/fetchCoreLogic";
import clsx from "clsx";

type Suggestion = { id: string; label: string; type: "address" | "suburb" };

export default function Search({ onSelect }: { onSelect: (s: Suggestion) => void }) {
  const { register, watch } = useForm<{ q: string }>({ defaultValues: { q: "" } });
  const q = watch("q");
  const [items, setItems] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = setTimeout(async () => {
      if (!q || q.length < 3) { setItems([]); return; }
      try {
        setLoading(true);
        const res = await clFetch<{ suggestions: Suggestion[] }>("/property/v1/suggest", { q });
        setItems(res.suggestions ?? []);
      } catch {
        setItems([]);
      } finally { setLoading(false); }
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="relative">
      <input
        {...register("q")}
        placeholder="Search a suburb or address e.g. Bondi NSW or 12 Example St"
        className="w-full rounded-xl border-0 bg-white px-4 py-3 text-base shadow-sm ring-1 ring-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
      />
      {loading && <div className="absolute right-3 top-3 text-sm text-slate-500">Loading…</div>}
      {items.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-200">
          {items.map((s) => (
            <li key={s.id}>
              <button
                onClick={() => onSelect(s)}
                className={clsx("w-full px-4 py-2 text-left hover:bg-brand-50")}
              >
                <span className="badge mr-2">{s.type}</span>{s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}