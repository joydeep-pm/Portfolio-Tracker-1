export interface TrackerItem {
  name: string;
  count: number;
  performance: number;
}

export const macroPillarRankings: TrackerItem[] = [
  { name: 'II. INDUSTRIAL & DEFENSE', count: 298, performance: -8.2 },
  { name: 'VI. COMMODITIES & MATERIALS', count: 442, performance: -8.8 },
  { name: 'III. DIGITAL ECONOMY', count: 292, performance: -9.9 },
  { name: 'I. FINANCIAL BACKBONE', count: 357, performance: -11.0 },
  { name: 'IV. CONSUMPTION & LIFESTYLE', count: 906, performance: -11.1 },
  { name: 'V. NATION BUILDING', count: 281, performance: -13.4 },
];

export const thematicAlpha: TrackerItem[] = [
  { name: 'PACKAGING FILMS', count: 3, performance: 9.7 },
  { name: 'HEATH & PHARMA RETAIL', count: 2, performance: 9.1 },
  { name: 'SUGAR', count: 25, performance: 7.1 },
  { name: 'CASTINGS & FORGINGS', count: 26, performance: 3.2 },
  { name: 'REITS', count: 6, performance: 1.8 },
  { name: 'LOGISTICS TECH', count: 1, performance: -1.0 },
  { name: 'PSU INFRA FINANCE', count: 28, performance: -1.4 },
  { name: 'EXCHANGES & PLATFORMS', count: 3, performance: -1.5 },
  { name: 'CONSUMER ELECTRONICS', count: 12, performance: -2.1 },
  { name: 'HOTELS & RESORTS', count: 18, performance: -2.8 },
];
