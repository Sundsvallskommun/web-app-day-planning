import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import Start from './start.component';

describe('Start', () => {
  it('renders the page heading', () => {
    render(<Start />);

    expect(screen.getByRole('heading', { level: 1, name: 'start:title' })).toBeInTheDocument();
  });
});
