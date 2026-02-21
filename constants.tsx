
import { NewsArticle } from './types';

export const SHEET_API_URL = "PASTE_YOUR_GOOGLE_SHEET_API_URL_HERE";

export const CATEGORIES = [
  "Technology", "Finance", "Health", "Politics", "Environment", "Entertainment", "Crypto", "Security"
];

export const SOURCE_DOMAINS: Record<string, string> = {
  'TechCrunch': 'techcrunch.com',
  'Bloomberg': 'bloomberg.com',
  'The Guardian': 'theguardian.com',
  'Nature News': 'nature.com',
  'Verge': 'theverge.com',
  'Reuters': 'reuters.com',
  'CNBC': 'cnbc.com',
  'Wired': 'wired.com',
  'Forbes': 'forbes.com',
  'The New York Times': 'nytimes.com',
  'Wall Street Journal': 'wsj.com'
};

// Fix: Export SENTIMENT_COLORS with subtle animated glow classes
export const SENTIMENT_COLORS: Record<string, string> = {
  Positive: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 animate-glow-positive",
  Neutral: "bg-slate-500/10 text-slate-400 border-slate-500/20 animate-glow-neutral",
  Negative: "bg-rose-500/10 text-rose-400 border-rose-500/40 animate-glow-negative",
};

export const SENTIMENT_THEME = {
  Positive: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    glow: "shadow-[0_0_15px_rgba(16,185,129,0.2)]",
    pulse: "animate-glow-positive"
  },
  Neutral: {
    bg: "bg-slate-500/10",
    text: "text-slate-400",
    border: "border-slate-500/20",
    glow: "",
    pulse: "animate-glow-neutral"
  },
  Negative: {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    border: "border-rose-500/40",
    glow: "shadow-[0_0_20px_rgba(244,63,94,0.3)]",
    pulse: "animate-glow-negative"
  }
};

export const MOCK_DATA: NewsArticle[] = [
  {
    id: '1',
    title: 'NVIDIA H100 GPU Demand Skyrockets Amidst LLM Arms Race',
    source: 'TechCrunch',
    publishedDate: '2024-05-15T10:00:00Z',
    summary: 'The infrastructure layer of AI is seeing unprecedented capital expenditure as cloud providers rush to secure compute capacity for the next generation of foundation models.',
    category: 'Technology',
    sentimentScore: 0.85,
    sentimentLabel: 'Positive',
    articleUrl: 'https://example.com/ai-health'
  },
  {
    id: '2',
    title: 'S&P 500 Braces for Impact as Algorithmic Trading Surges',
    source: 'Bloomberg',
    publishedDate: '2024-05-14T14:30:00Z',
    summary: 'Quantitative analysts warn that the density of AI-driven strategies in the mid-cap sector is reaching a tipping point, potentially increasing systemic tail-risk.',
    category: 'Finance',
    sentimentScore: -0.4,
    sentimentLabel: 'Negative',
    articleUrl: 'https://example.com/ai-finance'
  },
  {
    id: '3',
    title: 'EU AI Act: Final Implementation Guidelines Released',
    source: 'The Guardian',
    publishedDate: '2024-05-13T09:15:00Z',
    summary: 'Brussels provides clarity on high-risk AI definitions, setting a global precedent for algorithmic accountability and data transparency frameworks.',
    category: 'Politics',
    sentimentScore: 0.1,
    sentimentLabel: 'Neutral',
    articleUrl: 'https://example.com/ai-policy'
  },
  {
    id: '4',
    title: 'DeepMind AlphaFold 3 Decodes Complex Protein Interactions',
    source: 'Nature News',
    publishedDate: '2024-05-12T16:45:00Z',
    summary: 'The latest iteration of protein folding models now predicts interactions with DNA and RNA, accelerating the path to personalized genomic medicine.',
    category: 'Health',
    sentimentScore: 0.95,
    sentimentLabel: 'Positive',
    articleUrl: 'https://example.com/ai-green'
  },
  {
    id: '5',
    title: 'Cybersecurity Alert: LLM-Generated Phishing at Scale',
    source: 'Verge',
    publishedDate: '2024-05-11T11:20:00Z',
    summary: 'Security firms report a 400% increase in sophisticated spear-phishing campaigns likely orchestrated by autonomous agentic frameworks.',
    category: 'Security',
    sentimentScore: -0.7,
    sentimentLabel: 'Negative',
    articleUrl: 'https://example.com/ai-talent'
  }
];
