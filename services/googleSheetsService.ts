
import { NewsArticle } from '../types';
import { SHEET_API_URL, MOCK_DATA } from '../constants';
import { fetchRSSData } from './rssService';

/**
 * Service to interact with news data sources.
 * Primary: Google Sheets API
 * Secondary: RSS Integration Feed (from Integration RSS blueprint)
 * Fallback: Mock data
 */
export const fetchNewsData = async (): Promise<NewsArticle[]> => {
  // Try Google Sheets API first (Primary source)
  if (SHEET_API_URL && SHEET_API_URL.includes("1fZF65K67YeWK4weXORD gid=0#gid=0")) {
    try {
      const response = await fetch(SHEET_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      
      // Transform raw sheet data into our NewsArticle interface
      const sheetArticles = data.map((item: any, index: number) => ({
        id: item.id || `article-${index}`,
        title: item.Title || item.title || 'Untitled',
        source: item.Source || item.source || 'Unknown',
        publishedDate: item['Published Date'] || item.publishedDate || new Date().toISOString(),
        summary: item.Summary || item.summary || '',
        category: item.Category || item.category || 'General',
        sentimentScore: parseFloat(item['Sentiment Score'] || item.sentimentScore || '0'),
        sentimentLabel: (item['Sentiment Label'] || item.sentimentLabel || 'Neutral') as any,
        articleUrl: item['Article URL'] || item.articleUrl || '#',
      }));
      
      if (sheetArticles.length > 0) {
        console.log("Successfully loaded data from Google Sheets API");
        return sheetArticles;
      }
    } catch (error) {
      console.warn("Google Sheets API fetch failed:", error);
    }
  }

  // Try RSS feed as secondary source
  try {
    const rssData = await fetchRSSData();
    if (rssData.length > 0) {
      console.log("Successfully loaded data from RSS Integration Feed");
      return rssData;
    }
  } catch (error) {
    console.warn("RSS feed fetch failed, using mock data:", error);
  }

  // Fallback to mock data
  console.warn("Using mock data. Google Sheets API and RSS feed unavailable.");
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_DATA), 800));
};
