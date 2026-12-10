import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import BoardPage from './BoardPage';

function renderBoard() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <BoardPage />
    </QueryClientProvider>
  );
}

describe('BoardPage', () => {
  it('validates blank task titles, creates a task, and moves it via keyboard button', async () => {
    const user = userEvent.setup();
    renderBoard();

    expect(await screen.findByText('Kanban Board')).toBeInTheDocument();

    // Blank submission shows validation alert
    await user.click(screen.getByRole('button', { name: 'Add Task' }));
    expect(screen.getByRole('alert')).toHaveTextContent('at least 3 characters');

    // Create a valid task
    await user.type(screen.getByLabelText('New task title'), 'Deploy DevPulse');
    await user.click(screen.getByRole('button', { name: 'Add Task' }));

    expect(await screen.findByText('Deploy DevPulse')).toBeInTheDocument();

    // Move task right from Backlog -> In Progress
    await user.click(screen.getByRole('button', { name: 'Move Deploy DevPulse right' }));
    expect(await screen.findByText('In Progress (2)')).toBeInTheDocument();
  });
});
