import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import HeaderLogo from './header-logo.component';

describe('HeaderLogo', () => {
  it('links to the start page and shows the title and subtitle', () => {
    render(<HeaderLogo title="Dagsplanering VOF" subtitle="Sundsvalls kommun" />);

    expect(screen.getByRole('link', { name: /Dagsplanering VOF Sundsvalls kommun/ })).toHaveAttribute('href', '/');
    expect(screen.getByText('Sundsvalls kommun')).toBeInTheDocument();
  });

  it('leaves out the subtitle when there is none', () => {
    render(<HeaderLogo title="Dagsplanering VOF" href="/start" />);

    expect(screen.getByRole('link', { name: /^Dagsplanering VOF\./ })).toHaveAttribute('href', '/start');
  });
});
