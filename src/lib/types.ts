export interface Token {
  mint: string;           // Contract address
  symbol: string;         // e.g., "SOL"
  name: string;           // e.g., "Solana"
  decimals: number;       // e.g., 9
  logoURI?: string;       // Image URL
  tags?: string[];        // ["verified", "stablecoin"]
  extensions?: {
    coingeckoId?: string; // For price API
  };
}

export interface TokenWithPrice extends Token {
  price: number;          // Current USD price
  priceChange24h: number; // Percentage change
  marketCap?: number;
  volume24h?: number;
}

export interface ChartDataPoint {
  timestamp: number;      // Unix milliseconds
  price: number;
  volume?: number;
}

export interface TokenListResponse {
  tokens: Token[];
  page: number;
  limit: number;
  total: number;
}

export interface PriceHistoryResponse {
  mint: string;
  days: number;
  data: ChartDataPoint[];
}
