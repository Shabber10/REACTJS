import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DashboardPage from './DashboardPage';

// Mock Recharts ResponsiveContainer for jsdom (which has 0x0 layout dimensions)
vi.mock('recharts', async () => {
  const actual = await vi.importActual<typeof import('recharts')>('recharts');
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div style={{ width: 400, height: 240 }}>{children}</div>
    ),
  };
});

describe('DashboardPage', () => {
  it('renders KPI cards and sprint progress after loading tasks', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    );

    expect(await screen.findByText('Engineering Overview')).toBeInTheDocument();
    expect(screen.getByTestId('kpi-total')).toHaveTextContent('4');
    expect(screen.getByTestId('kpi-done')).toHaveTextContent('1');
  });
});
