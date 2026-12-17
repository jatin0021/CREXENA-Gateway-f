import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ToastProvider } from '../contexts/ToastContext';
import { Button, Badge, Input, ThemeToggle } from '../components/ui';

describe('Phase 2 Design System & Theme Foundation', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.documentElement.setAttribute('data-theme', 'light');
  });

  it('toggles between light and dark theme and persists to localStorage', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    );

    const toggleBtn = screen.getByTestId('theme-toggle');
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    fireEvent.click(toggleBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('paynode_theme')).toBe('dark');

    fireEvent.click(toggleBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(localStorage.getItem('paynode_theme')).toBe('light');
  });

  it('renders sharp UI primitives cleanly', () => {
    render(
      <ThemeProvider>
        <ToastProvider>
          <div>
            <Button variant="primary">Accept Crypto</Button>
            <Badge variant="success">FINISHED</Badge>
            <Input label="Amount" placeholder="100.00" />
          </div>
        </ToastProvider>
      </ThemeProvider>,
    );

    expect(screen.getByRole('button', { name: 'Accept Crypto' })).toBeInTheDocument();
    expect(screen.getByText('FINISHED')).toBeInTheDocument();
    expect(screen.getByLabelText('Amount')).toBeInTheDocument();
  });
});
