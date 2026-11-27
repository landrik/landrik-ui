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
});
