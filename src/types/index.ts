// Market Map Data Types

export interface ClusterPerformance {
  cluster: string;
  count: number;
  performance: {
    '1D': number;
    '1W': number;
    '1M': number;
    '3M': number;
    '6M': number;
    '12M': number;
    'YTD': number;
  };
}

export interface CategorySection {
  title: string;
  clusters: ClusterPerformance[];
}

export interface MarketMapData {
  categories: CategorySection[];
  serverTime: string;
  totalIndustries: number;
}

export type ViewMode = 'heatmap' | 'chart';
export type CategoryMode = 'thematic' | 'macro';
export type Exchange = 'NSE' | 'BSE';

// Placeholder for existing components (not used in market-map view)
export interface NodeCard {
  nodeLabel: string;
  title: string;
  count: number;
  themeColor: string;
}
