'use client';

import { useState, useEffect, useCallback } from 'react';
import TokenGrid from '@/components/TokenGrid';
import SearchBar from '@/components/SearchBar';
import { Token, TokenMarketData, TokenWithPrice } from '@/lib/types';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const [tokens, setTokens] = useState<TokenWithPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const enrichWithMarketData = useCallback(async (tokenList: Token[]) => {
    const mints = tokenList.map((token) => token.mint).join(',');
    if (!mints) return tokenList;

    try {
      const marketRes = await fetch(`/api/market?mints=${mints}`);
      const marketJson: { market: Record<string, TokenMarketData> } = await marketRes.json();
      return tokenList.map((token) => ({
        ...token,
        market: marketJson.market[token.mint],
      }));
    } catch (error) {
      console.error('Error fetching market data:', error);
      return tokenList;
    }
  }, []);

  const fetchTokens = useCallback(async (pageNum: number, search: string, append = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: '30',
        search,
      });

      const response = await fetch(`/api/tokens?${params}`);
      const data = await response.json();
      const withMarket = await enrichWithMarketData(data.tokens);

      if (append) {
        setTokens((prev) => [...prev, ...withMarket]);
      } else {
        setTokens(withMarket);
      }

      setHasMore(data.tokens.length === 30);
    } catch (error) {
      console.error('Error fetching tokens:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [enrichWithMarketData]);

  useEffect(() => {
    setPage(1);
    fetchTokens(1, searchQuery, false);
  }, [searchQuery, fetchTokens]);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (!tokens.length) return;
      const refreshed = await enrichWithMarketData(tokens);
      setTokens(refreshed);
    }, 20000);

    return () => clearInterval(interval);
  }, [tokens, enrichWithMarketData]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchTokens(nextPage, searchQuery, true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse Solana Tokens</h2>
        <p className="text-gray-600">Live market feed with price, MC, FDV and real-time refresh</p>
      </div>

      <div className="mb-6">
        <SearchBar onSearch={setSearchQuery} />
      </div>

      <TokenGrid tokens={tokens} loading={loading} />

      {!loading && hasMore && tokens.length > 0 && (
        <div className="mt-8 text-center">
          <button
            onClick={loadMore}
            disabled={loadingMore}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loadingMore ? (
              <>
                <Loader2 className="animate-spin h-5 w-5" />
                Loading more...
              </>
            ) : (
              'Load More Tokens'
            )}
          </button>
        </div>
      )}
    </div>
  );
}
