import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Sidebar } from './Sidebar';

describe('Sidebar', () => {
  it('renders desktop navigation with active page indicator', () => {
    render(
      <Sidebar activePage="introduction" isOpen={false} onSelectPage={vi.fn()} onClose={vi.fn()} />
    );

    const desktopNav = screen.getByRole('navigation', {
      name: /desktop documentation navigation/i,
    });
    const introButton = within(desktopNav).getByRole('button', { name: 'Introduction' });
    const gettingStartedButton = within(desktopNav).getByRole('button', {
      name: 'Getting Started',
    });

    expect(introButton).toHaveAttribute('aria-current', 'page');
    expect(gettingStartedButton).not.toHaveAttribute('aria-current');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders mobile drawer when open and closes via button, overlay, and Escape key', () => {
    const onClose = vi.fn();

    render(
      <Sidebar activePage="introduction" isOpen={true} onSelectPage={vi.fn()} onClose={onClose} />
    );

    const dialog = screen.getByRole('dialog', { name: /documentation navigation/i });
    expect(dialog).toBeInTheDocument();

    fireEvent.click(within(dialog).getByRole('button', { name: /close navigation menu/i }));
    expect(onClose).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByTestId('sidebar-overlay'));
    expect(onClose).toHaveBeenCalledTimes(2);

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('selects page and closes drawer when clicking a mobile navigation item', () => {
    const onSelectPage = vi.fn();
    const onClose = vi.fn();

    render(
      <Sidebar
        activePage="introduction"
        isOpen={true}
        onSelectPage={onSelectPage}
        onClose={onClose}
      />
    );

    const dialog = screen.getByRole('dialog', { name: /documentation navigation/i });
    fireEvent.click(within(dialog).getByRole('button', { name: 'Getting Started' }));

    expect(onSelectPage).toHaveBeenCalledWith('getting-started');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
