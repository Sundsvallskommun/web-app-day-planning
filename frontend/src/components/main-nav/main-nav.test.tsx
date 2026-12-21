import { useHandlerGroupStore } from '@services/handler-group-service/handler-group-service';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import MainNav from './main-nav.component';

const pathname = vi.hoisted(() => ({ current: '/' }));

vi.mock('next/navigation', () => ({
  usePathname: () => pathname.current,
}));

describe('MainNav', () => {
  afterEach(() => {
    pathname.current = '/';
    useHandlerGroupStore.getState().reset();
  });

  it('marks "Mitt arbete" as the current page on the start page', () => {
    render(<MainNav />);

    const myWork = screen.getByRole('menuitem', { name: 'layout:nav.my_work' });
    expect(myWork).toHaveAttribute('href', '/');
    expect(myWork).toHaveAttribute('aria-current', 'page');
  });

  it('does not mark it as current on other pages', () => {
    pathname.current = '/login';
    render(<MainNav />);

    expect(screen.getByRole('menuitem', { name: 'layout:nav.my_work' })).not.toHaveAttribute('aria-current');
  });

  it('lets several handler groups be selected at once', () => {
    useHandlerGroupStore.getState().setGroups([
      { id: 'group-1', name: 'Grupp 1' },
      { id: 'group-2', name: 'Grupp 2' },
    ]);
    render(<MainNav />);

    fireEvent.click(screen.getByRole('menuitem', { name: 'layout:nav.handler_groups' }));
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Grupp 1' }));
    fireEvent.click(screen.getByRole('menuitemcheckbox', { name: 'Grupp 2' }));

    expect(useHandlerGroupStore.getState().selectedGroupIds).toEqual(['group-1', 'group-2']);
    expect(screen.getByRole('menuitemcheckbox', { name: 'Grupp 1' })).toBeChecked();
  });

  it('says so when there are no handler groups', () => {
    render(<MainNav />);

    fireEvent.click(screen.getByRole('menuitem', { name: 'layout:nav.handler_groups' }));

    expect(screen.getByText('layout:nav.no_handler_groups')).toBeInTheDocument();
  });
});
