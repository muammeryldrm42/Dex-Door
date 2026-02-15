export interface Token {
  mint: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
  extensions?: {
    coingeckoId?: string;
  };
}

export interface TokenMarketData {
  price: number;
  priceChange24h: number;
  marketCap?: number;
  fdv?: number;
  volume24h?: number;
  updatedAt: number;
}

export interface TokenWithPrice extends Token {
  market?: TokenMarketData;
}

export interface ChartDataPoint {
  timestamp: number;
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
