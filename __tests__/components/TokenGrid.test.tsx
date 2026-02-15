import { render, screen } from '@testing-library/react';
import TokenGrid from '@/components/TokenGrid';
import { Token } from '@/lib/types';

const mockTokens: Token[] = [
  {
    mint: 'So11111111111111111111111111111111111111112',
    symbol: 'SOL',
    name: 'Solana',
    decimals: 9,
    logoURI: 'https://example.com/sol.png',
    tags: ['verified'],
  },
  {
    mint: 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    tags: ['stablecoin'],
  },
];

describe('TokenGrid', () => {
  it('renders token cards', () => {
    render(<TokenGrid tokens={mockTokens} />);
    expect(screen.getByText('Solana')).toBeInTheDocument();
    expect(screen.getByText('SOL')).toBeInTheDocument();
    expect(screen.getByText('USD Coin')).toBeInTheDocument();
    expect(screen.getByText('USDC')).toBeInTheDocument();
  });

  it('shows loading spinner when loading', () => {
    render(<TokenGrid tokens={[]} loading={true} />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('shows empty state when no tokens', () => {
    render(<TokenGrid tokens={[]} />);
    expect(screen.getByText(/no tokens found/i)).toBeInTheDocument();
  });

  it('renders correct number of token cards', () => {
    const { container } = render(<TokenGrid tokens={mockTokens} />);
    const tokenCards = container.querySelectorAll('a[href^="/token/"]');
    expect(tokenCards).toHaveLength(2);
  });
});
