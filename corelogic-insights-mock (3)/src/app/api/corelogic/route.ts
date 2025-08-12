
import { NextRequest, NextResponse } from "next/server";
import { mockSuggestions, mockPropertyDetail, mockSuburbMetricsBondi, mockSuburbMetricsManly } from "./mock-data";

const BASE = process.env.CORELOGIC_BASE_URL;
const KEY  = process.env.CORELOGIC_API_KEY;
const USE_MOCK = process.env.MOCK_DATA === "true" || !KEY;

export async function POST(req: NextRequest) {
  try {
    const { path, params } = await req.json() as { path: string; params?: Record<string, string> };

    if (USE_MOCK) {
      // Simple path switcher to emulate CoreLogic endpoints used by the UI
      if (path === "/property/v1/suggest") {
        const q = (params?.q ?? "").toLowerCase();
        const filtered = mockSuggestions.filter(s => s.label.toLowerCase().includes(q));
        return NextResponse.json({ suggestions: filtered });
      }
      if (path === "/property/v1/detail") {
        return NextResponse.json(mockPropertyDetail);
      }
      if (path === "/market/v1/suburb-metrics") {
        const id = params?.suburbId || params?.id || "";
        if (id === "sub-002") return NextResponse.json(mockSuburbMetricsManly);
        return NextResponse.json(mockSuburbMetricsBondi);
      }
      return NextResponse.json({ error: "Unknown mock path" }, { status: 404 });
    }

    if (!KEY || !BASE) {
      return NextResponse.json(
        { error: "CoreLogic credentials not configured" },
        { status: 500 }
      );
    }

    const url = new URL(path, BASE);
    Object.entries(params || {}).forEach(([k, v]) => url.searchParams.set(k, v));

    const res = await fetch(url.toString(), {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${KEY}`
      },
      cache: "no-store"
    });

    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ error: text || res.statusText }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "Unexpected error" }, { status: 500 });
  }
}
