// Stack.test.tsx
import React from 'react';
import { render, screen } from '../../../utils/test-utils';
import '@testing-library/jest-dom';
import { Stack } from './Stack';
import { lightTheme } from '../../../theme/theme';

describe('Stack', () => {
  it('defaults to vertical column layout', () => {
    render(
      <Stack data-testid="stack">
        <span>One</span>
        <span>Two</span>
      </Stack>
    );

    expect(screen.getByTestId('stack')).toHaveStyle({
      display: 'flex',
      flexDirection: 'column',
    });
  });

  it('applies horizontal direction, gap, align, justify, and wrap', () => {
    render(
      <Stack
        direction="horizontal"
        gap={4}
        align="center"
        justify="space-between"
        wrap
        data-testid="horizontal-stack"
      >
        <span>One</span>
        <span>Two</span>
      </Stack>
    );

    expect(screen.getByTestId('horizontal-stack')).toHaveStyle({
      display: 'flex',
      flexDirection: 'row',
      gap: `${lightTheme.spacing[4]}px`,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
    });
  });
});
