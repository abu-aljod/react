import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Loading from '../Loading';

describe('Loading', () => {
  it('displays the loading indicator text', () => {
    render(<Loading />);
    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });
});
