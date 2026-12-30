// Grid.test.tsx
import React from 'react';
import { render, screen } from '../../../utils/test-utils';
import '@testing-library/jest-dom';
import { Grid } from './Grid';
import { lightTheme } from '../../../theme/theme';

describe('Grid', () => {
  it('uses theme.grid.columns by default', () => {
    render(<Grid data-testid="grid">Content</Grid>);

    expect(screen.getByTestId('grid')).toHaveStyle({
      display: 'grid',
      gridTemplateColumns: `repeat(${lightTheme.grid.columns}, minmax(0, 1fr))`,
    });
  });

  it('applies custom columns, areas, and gridArea without forcing theme columns on items', () => {
    render(
      <Grid
        columns="240px 1fr"
        areas={['Header Header', 'Sidebar Main']}
        gap={4}
        data-testid="shell-grid"
      >
        <Grid gridArea="Sidebar" data-testid="sidebar">
          Sidebar
        </Grid>
      </Grid>
    );

    expect(screen.getByTestId('shell-grid')).toHaveStyle({
      gridTemplateColumns: '240px 1fr',
      gridTemplateAreas: '"Header Header" "Sidebar Main"',
      gap: `${lightTheme.spacing[4]}px`,
    });

    const sidebar = screen.getByTestId('sidebar');
    expect(sidebar).toHaveStyle({ gridArea: 'Sidebar' });
    expect(sidebar.style.gridTemplateColumns).toBe('');
  });

  it('applies mobile-first xs breakpoint media query before sm/md', () => {
    render(
      <Grid
        columns={{ base: 1, xs: 2, md: 6 }}
        data-testid="mobile-grid"
      >
        <Grid colSpan={{ base: 1, xs: 2 }} data-testid="mobile-cell">
          Card
        </Grid>
      </Grid>
    );

    const grid = screen.getByTestId('mobile-grid');
    const cell = screen.getByTestId('mobile-cell');

    // Base mobile default (< 480px)
    expect(grid).toHaveStyle({
      gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
    });

    // Inspect generated styled-components CSS for xs and md media queries
    const allCss = Array.from(document.querySelectorAll('style'))
      .map((tag) => tag.textContent)
      .join('\n');

    expect(allCss).toContain(`@media (min-width: ${lightTheme.breakpoints.xs})`);
    expect(allCss).toContain('repeat(2, minmax(0, 1fr))');
    expect(allCss).toContain('span 2/span 2');

    // Ensure xs appears before md in the stylesheet so mobile-first cascade works
    const xsIndex = allCss.indexOf(`(min-width: ${lightTheme.breakpoints.xs})`);
    const mdIndex = allCss.indexOf(`(min-width: ${lightTheme.breakpoints.md})`);
    expect(xsIndex).toBeGreaterThan(-1);
    expect(mdIndex).toBeGreaterThan(xsIndex);
  });
});
