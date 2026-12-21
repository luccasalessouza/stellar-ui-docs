import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY, ThemeProvider } from '../contexts/ThemeContext';
import { Header } from './Header';

describe('Header', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders logo, GitHub link, mobile menu button, and no fake search input', () => {
    render(
      <ThemeProvider>
        <Header isSidebarOpen={false} onOpenSidebar={vi.fn()} onSelectHome={vi.fn()} />
      </ThemeProvider>
    );

    expect(screen.getByText('Stellar UI')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute('target', '_blank');
    expect(screen.getByRole('button', { name: /open navigation menu/i })).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/search/i)).not.toBeInTheDocument();
  });

  it('toggles dark mode and updates button aria-label and persistence', () => {
    render(
      <ThemeProvider>
        <Header isSidebarOpen={false} onOpenSidebar={vi.fn()} onSelectHome={vi.fn()} />
      </ThemeProvider>
    );

    const toggleButton = screen.getByRole('button', { name: /switch to dark mode/i });
    expect(toggleButton).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(toggleButton);

    expect(screen.getByRole('button', { name: /switch to light mode/i })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(document.documentElement).toHaveClass('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('calls onOpenSidebar when mobile menu button is clicked', () => {
    const onOpenSidebar = vi.fn();

    render(
      <ThemeProvider>
        <Header isSidebarOpen={false} onOpenSidebar={onOpenSidebar} onSelectHome={vi.fn()} />
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /open navigation menu/i }));

    expect(onOpenSidebar).toHaveBeenCalledTimes(1);
  });
});
