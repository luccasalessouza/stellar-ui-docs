import { fireEvent, render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders the Introduction page by default inside DocLayout', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /introduction to stellar ui/i })
    ).toBeInTheDocument();
  });

  it('switches between Introduction and Getting Started via sidebar navigation', () => {
    render(<App />);

    const desktopNav = screen.getByRole('navigation', {
      name: /desktop documentation navigation/i,
    });

    fireEvent.click(within(desktopNav).getByRole('button', { name: 'Getting Started' }));

    expect(screen.getByRole('heading', { level: 1, name: /getting started/i })).toBeInTheDocument();
    expect(within(desktopNav).getByRole('button', { name: 'Getting Started' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    fireEvent.click(within(desktopNav).getByRole('button', { name: 'Introduction' }));

    expect(
      screen.getByRole('heading', { level: 1, name: /introduction to stellar ui/i })
    ).toBeInTheDocument();
    expect(within(desktopNav).getByRole('button', { name: 'Introduction' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('opens and closes the mobile drawer from the header and navigates between pages', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /open navigation menu/i }));

    const dialog = screen.getByRole('dialog', { name: /documentation navigation/i });
    expect(dialog).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const reopenedDialog = screen.getByRole('dialog', { name: /documentation navigation/i });
    fireEvent.click(within(reopenedDialog).getByRole('button', { name: 'Getting Started' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /getting started/i })).toBeInTheDocument();
  });
});
