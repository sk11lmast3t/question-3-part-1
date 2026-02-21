
export type SentimentLabel = 'Positive' | 'Neutral' | 'Negative';

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  publishedDate: string;
  summary: string;
  category: string;
  sentimentScore: number; // -1 to +1
  sentimentLabel: SentimentLabel;
  articleUrl: string;
}

export interface FilterState {
  search: string;
  category: string;
  sentiment: string;
  dateRange: {
    start: string;
    end: string;
  };
}

export enum DashboardView {
  OVERVIEW = 'overview',
  NEWS_FEED = 'feed',
  ANALYTICS = 'analytics',
  SETTINGS = 'settings'
}
