import { emptyUser } from '@services/user-service/defaults';
import { useUserStore } from '@services/user-service/user-service';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import MobileMenu from './mobile-menu.component';

const mockName = 'Test Testsson';

describe('MobileMenu', () => {
  afterEach(() => {
    useUserStore.getState().reset();
  });

  it('opens from the menu button and shows the user name and a logout link', () => {
    useUserStore.getState().setUser({ ...emptyUser, name: mockName });
    render(<MobileMenu />);

    fireEvent.click(screen.getByRole('button', { name: /menu/i }));

    expect(screen.getByText(mockName)).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'layout:nav.my_work' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('menuitem', { name: /logout/i })).toHaveAttribute('href', '/logout');
  });
});
