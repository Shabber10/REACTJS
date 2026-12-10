import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { Counter } from './Counter.jsx';

afterEach(() => {
  cleanup();
});

describe('Counter', () => {
  it('renders initial count and increments on click', async () => {
    const user = userEvent.setup();
    render(<Counter initial={2} />);

    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 2');
    await user.click(screen.getByRole('button', { name: /increment/i }));
    expect(screen.getByTestId('count-value')).toHaveTextContent('Count: 3');
  });
});
