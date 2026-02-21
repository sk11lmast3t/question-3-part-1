import { NewsArticle } from '../types';

/**
 * RSS Feed configuration from Integration RSS blueprint
 */
const RSS_FEED_CONFIG = {
  url: 'https://rss.app/feeds/vI1TPPKAnJ1YW4ot.xml',
  maxResults: 10,
  gzip: true,
};

/**
 * Sentiment scoring based on keywords and content analysis
 */
const analyzeSentiment = (text: string): { score: number; label: 'Positive' | 'Neutral' | 'Negative' } => {
  const positiveKeywords = ['surge', 'growth', 'profit', 'success', 'breakthrough', 'advance', 'record', 'gain', 'rally', 'boom', 'award', 'leader', 'innovation', 'strong', 'positive'];
  const negativeKeywords = ['decline', 'loss', 'crash', 'fail', 'risk', 'threat', 'crisis', 'drop', 'plunge', 'warning', 'disaster', 'weak', 'negative', 'recession', 'bankruptcy'];
  
  const lowerText = text.toLowerCase();
  let score = 0;
  
  positiveKeywords.forEach(keyword => {
    const count = (lowerText.match(new RegExp(keyword, 'g')) || []).length;
    score += count * 0.2;
  });
  
  negativeKeywords.forEach(keyword => {
    const count = (lowerText.match(new RegExp(keyword, 'g')) || []).length;
    score -= count * 0.2;
  });
  
  // Clamp score between -1 and 1
  score = Math.max(-1, Math.min(1, score));
  
  let label: 'Positive' | 'Neutral' | 'Negative';
  if (score > 0.2) label = 'Positive';
  else if (score < -0.2) label = 'Negative';
  else label = 'Neutral';
  
  return { score, label };
};

/**
 * Extract category from RSS item content or title
 */
const extractCategory = (title: string, description: string): string => {
  const text = `${title} ${description}`.toLowerCase();
  const categories: Record<string, string[]> = {
    'Technology': ['tech', 'ai', 'software', 'hardware', 'digital', 'cyber', 'data', 'algorithm', 'code'],
    'Finance': ['stock', 'market', 'bank', 'investment', 'crypto', 'trade', 'economy', 'fund', 'revenue'],
    'Health': ['health', 'medical', 'disease', 'drug', 'hospital', 'covid', 'vaccine', 'mental', 'fitness'],
    'Politics': ['government', 'election', 'parliament', 'president', 'congress', 'policy', 'law', 'vote'],
    'Environment': ['climate', 'environment', 'green', 'renewable', 'pollution', 'carbon', 'energy'],
    'Entertainment': ['movie', 'music', 'film', 'actor', 'celebrity', 'show', 'entertainment'],
    'Security': ['security', 'hack', 'breach', 'attack', 'malware', 'threat', 'vulnerability', 'fraud'],
    'Crypto': ['bitcoin', 'ethereum', 'crypto', 'blockchain', 'defi', 'nft', 'coin'],
  };
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => text.includes(keyword))) {
      return category;
    }
  }
  
  return 'Technology'; // Default category
};

/**
 * Fetch and parse RSS feed from the blueprint configuration
 */
export const fetchRSSData = async (): Promise<NewsArticle[]> => {
  try {
    const response = await fetch(RSS_FEED_CONFIG.url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const xmlText = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, 'application/xml');
    
    // Check for parsing errors
    if (xmlDoc.getElementsByTagName('parsererror').length > 0) {
      throw new Error('Failed to parse RSS XML');
    }
    
    const items = xmlDoc.getElementsByTagName('item');
    const articles: NewsArticle[] = [];
    
    // Process up to maxResults items
    for (let i = 0; i < Math.min(items.length, RSS_FEED_CONFIG.maxResults); i++) {
      const item = items[i];
      
      const title = item.getElementsByTagName('title')[0]?.textContent || 'Untitled';
      const description = item.getElementsByTagName('description')[0]?.textContent || '';
      const link = item.getElementsByTagName('link')[0]?.textContent || '#';
      const pubDate = item.getElementsByTagName('pubDate')[0]?.textContent || new Date().toISOString();
      const creator = item.getElementsByTagName('creator')[0]?.textContent || 
                     item.getElementsByTagName('author')[0]?.textContent || 'Unknown';
      
      // Extract summary (first 200 characters of description, removing HTML)
      const plainDescription = description
        .replace(/<[^>]*>/g, '')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .substring(0, 200);
      
      const { score, label } = analyzeSentiment(`${title} ${plainDescription}`);
      const category = extractCategory(title, plainDescription);
      
      articles.push({
        id: `rss-${i}-${Date.now()}`,
        title,
        source: creator,
        publishedDate: new Date(pubDate).toISOString(),
        summary: plainDescription,
        category,
        sentimentScore: score,
        sentimentLabel: label,
        articleUrl: link,
      });
    }
    
    console.log(`Successfully fetched ${articles.length} articles from RSS feed`);
    return articles;
    
  } catch (error) {
    console.error('Failed to fetch RSS data:', error);
    return [];
  }
};
