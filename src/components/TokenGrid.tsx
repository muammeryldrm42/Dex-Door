'use client';

import { Token } from '@/lib/types';
import TokenCard from './TokenCard';
import LoadingSpinner from './LoadingSpinner';

interface TokenGridProps {
  tokens: Token[];
  loading?: boolean;
}

export default function TokenGrid({ tokens, loading }: TokenGridProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner />
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No tokens found.</p>
        <p className="text-sm mt-2">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {tokens.map((token) => (
        <TokenCard key={token.mint} token={token} />
      ))}
    </div>
  );
}
