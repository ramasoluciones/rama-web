import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '@/App';

describe('App', () => {
  it('renderiza el título principal', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /rama-web/i })).toBeInTheDocument();
  });

  it('incrementa el contador al hacer clic en el botón', async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole('button', { name: /contador: 0/i });
    await user.click(button);

    expect(screen.getByRole('button', { name: /contador: 1/i })).toBeInTheDocument();
  });
});
