import { render } from '@testing-library/react';
import PriceChart from '@/components/PriceChart';
import { ChartDataPoint } from '@/lib/types';

const mockData: ChartDataPoint[] = [
  { timestamp: 1643673600000, price: 100 },
  { timestamp: 1643760000000, price: 105 },
  { timestamp: 1643846400000, price: 103 },
  { timestamp: 1643932800000, price: 108 },
];

describe('PriceChart', () => {
  it('renders without crashing', () => {
    const { container } = render(<PriceChart data={mockData} />);
    // Recharts renders SVG elements
    expect(container.querySelector('.recharts-wrapper')).toBeInTheDocument();
  });

  it('displays correct timeframe label', () => {
    const { getByText } = render(<PriceChart data={mockData} timeframe="7D" />);
    expect(getByText(/7D/)).toBeInTheDocument();
  });

  it('renders with different timeframes', () => {
    const { rerender, getByText } = render(<PriceChart data={mockData} timeframe="1D" />);
    expect(getByText(/1D/)).toBeInTheDocument();
    
    rerender(<PriceChart data={mockData} timeframe="30D" />);
    expect(getByText(/30D/)).toBeInTheDocument();
  });
});
