
export const mockSuggestions = [
  { id: "addr-001", label: "12 Example St, Bondi NSW 2026", type: "address" },
  { id: "sub-001", label: "Bondi NSW 2026", type: "suburb" },
  { id: "sub-002", label: "Manly NSW 2095", type: "suburb" }
];

export const mockPropertyDetail = {
  address: "12 Example St, Bondi NSW 2026",
  bedrooms: 3,
  bathrooms: 2,
  landSizeSqm: 312,
  lastSalePrice: 2450000,
  lastSaleDate: "2023-11-18",
  avm: { value: 2635000, confidence: "High" }
};

export const mockSuburbMetricsBondi = {
  suburb: "Bondi",
  state: "NSW",
  medianPrice: 2200000,
  daysOnMarket: 27,
  clearanceRatePct: 74,
  trend: [
    { month: "2024-08", median: 2050000 },
    { month: "2024-09", median: 2065000 },
    { month: "2024-10", median: 2070000 },
    { month: "2024-11", median: 2085000 },
    { month: "2024-12", median: 2100000 },
    { month: "2025-01", median: 2120000 },
    { month: "2025-02", median: 2135000 },
    { month: "2025-03", median: 2140000 },
    { month: "2025-04", median: 2160000 },
    { month: "2025-05", median: 2175000 },
    { month: "2025-06", median: 2190000 },
    { month: "2025-07", median: 2200000 }
  ]
};

export const mockSuburbMetricsManly = {
  suburb: "Manly",
  state: "NSW",
  medianPrice: 2350000,
  daysOnMarket: 29,
  clearanceRatePct: 71,
  trend: [
    { month: "2024-08", median: 2180000 },
    { month: "2024-09", median: 2195000 },
    { month: "2024-10", median: 2210000 },
    { month: "2024-11", median: 2220000 },
    { month: "2024-12", median: 2235000 },
    { month: "2025-01", median: 2250000 },
    { month: "2025-02", median: 2260000 },
    { month: "2025-03", median: 2275000 },
    { month: "2025-04", median: 2290000 },
    { month: "2025-05", median: 2310000 },
    { month: "2025-06", median: 2330000 },
    { month: "2025-07", median: 2350000 }
  ]
};
