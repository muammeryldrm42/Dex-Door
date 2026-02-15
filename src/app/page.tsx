'use client';

import { useState, useEffect, useCallback } from 'react';
import TokenGrid from '@/components/TokenGrid';
import SearchBar from '@/components/SearchBar';
import FilterBar from '@/components/FilterBar';
import { Token } from '@/lib/types';
import { Loader2 } from 'lucide-react';

export default function HomePage() {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchTokens = useCallback(async (pageNum: number, search: string, filter: string, append = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }

      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: '50',
        search,
        filter,
      });

      const response = await fetch(`/api/tokens?${params}`);
      const data = await response.json();

      if (append) {
        setTokens((prev) => [...prev, ...data.tokens]);
      } else {
        setTokens(data.tokens);
      }

      setHasMore(data.tokens.length === 50);
    } catch (error) {
      console.error('Error fetching tokens:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    setPage(1);
    fetchTokens(1, searchQuery, activeFilter, false);
  }, [searchQuery, activeFilter, fetchTokens]);

  const loadMore = () => {
    if (!loadingMore && hasMore) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchTokens(nextPage, searchQuery, activeFilter, true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Browse Solana Tokens
        </h2>
        <p className="text-gray-600">
          Explore {tokens.length > 0 ? 'thousands of' : 'all'} SPL tokens on the Solana blockchain
        </p>
      </div>

      <div className="mb-6 space-y-4">
        <SearchBar onSearch={setSearchQuery} />
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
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
