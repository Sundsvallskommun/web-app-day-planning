import { emptyUser } from '@services/user-service/defaults';
import { useUserStore } from '@services/user-service/user-service';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import UserMenu from './user-menu.component';

const mockName = 'Test Testsson';

describe('UserMenu', () => {
  afterEach(() => {
    useUserStore.getState().reset();
  });

  it('shows the user name first and a logout link in the dropdown', () => {
    useUserStore.getState().setUser({ ...emptyUser, name: mockName });
    render(<UserMenu />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText(mockName)).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: /logout/i })).toHaveAttribute('href', '/logout');
  });

  it('renders nothing before the user is loaded', () => {
    const { container } = render(<UserMenu />);

    expect(container).toBeEmptyDOMElement();
  });
});
