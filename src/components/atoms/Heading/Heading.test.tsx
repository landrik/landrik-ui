import React from 'react';
import { render, screen } from '../../../utils/test-utils';
import '@testing-library/jest-dom';
import { Heading } from './Heading';
import { lightTheme } from '../../../theme/theme';

describe('Heading', () => {
  describe('Rendering & Semantic Heading Levels', () => {
    it('renders children inside an h2 heading by default', () => {
      render(<Heading>Section Title</Heading>);
      const heading = screen.getByRole('heading', { level: 2, name: 'Section Title' });
      expect(heading).toBeInTheDocument();
    });

    it.each([
      ['h1', 1],
      ['h2', 2],
      ['h3', 3],
      ['h4', 4],
      ['h5', 5],
      ['h6', 6],
    ] as const)('renders as %s tag when as="%s" is passed', (tag, level) => {
      render(<Heading as={tag}>Heading {level}</Heading>);
      expect(screen.getByRole('heading', { level, name: `Heading ${level}` })).toBeInTheDocument();
    });

    it.each([
      ['h1', lightTheme.typography.size['4xl']],
      ['h2', lightTheme.typography.size['3xl']],
      ['h3', lightTheme.typography.size['2xl']],
      ['h4', lightTheme.typography.size.xl],
      ['h5', lightTheme.typography.size.lg],
      ['h6', lightTheme.typography.size.base],
    ] as const)('applies default font size for %s when size prop is omitted', (tag, expectedSize) => {
      render(<Heading as={tag}>Default Sized {tag}</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({ fontSize: expectedSize });
    });
  });

  describe('Typography Sizes & Weights', () => {
    it.each([
      ['xs', lightTheme.typography.size.xs],
      ['sm', lightTheme.typography.size.sm],
      ['base', lightTheme.typography.size.base],
      ['lg', lightTheme.typography.size.lg],
      ['xl', lightTheme.typography.size.xl],
      ['2xl', lightTheme.typography.size['2xl']],
      ['3xl', lightTheme.typography.size['3xl']],
      ['4xl', lightTheme.typography.size['4xl']],
      ['5xl', lightTheme.typography.size['5xl']],
    ] as const)('applies %s font size', (size, expectedSize) => {
      render(<Heading size={size}>Sized Header</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({ fontSize: expectedSize });
    });

    it.each([
      ['normal', String(lightTheme.typography.weight.normal)],
      ['medium', String(lightTheme.typography.weight.medium)],
      ['semibold', String(lightTheme.typography.weight.semibold)],
      ['bold', String(lightTheme.typography.weight.bold)],
    ] as const)('applies %s font weight', (weight, expectedWeight) => {
      render(<Heading weight={weight}>Weighted Header</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({ fontWeight: expectedWeight });
    });
  });

  describe('Alignment & Color Variants', () => {
    it.each(['left', 'center', 'right'] as const)('aligns text to %s', (align) => {
      render(<Heading align={align}>Aligned Header</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({ textAlign: align });
    });

    it.each([
      ['default', lightTheme.color.text.default],
      ['primary', lightTheme.color.accent.text],
      ['secondary', lightTheme.color.neutral.text],
      ['muted', lightTheme.color.text.muted],
    ] as const)('applies %s variant color', (variant, expectedColor) => {
      render(<Heading variant={variant}>Variant Header</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({ color: expectedColor });
    });
  });

  describe('Truncation, Responsive Props & DOM Attributes', () => {
    it('applies ellipsis truncation styles when truncate is true', () => {
      render(<Heading truncate>Truncated Heading</Heading>);
      expect(screen.getByRole('heading')).toHaveStyle({
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      });
    });

    it('applies base styles when responsive objects are passed for size and align', () => {
      render(
        <Heading
          size={{ base: 'lg', md: '2xl' }}
          align={{ base: 'left', md: 'center' }}
        >
          Responsive Heading
        </Heading>
      );

      expect(screen.getByRole('heading')).toHaveStyle({
        fontSize: lightTheme.typography.size.lg,
        textAlign: 'left',
      });
    });

    it('does not leak custom style props onto the DOM element', () => {
      render(
        <Heading size="xl" weight="medium" variant="primary" align="center" truncate>
          Clean DOM Heading
        </Heading>
      );

      const heading = screen.getByRole('heading');
      expect(heading).not.toHaveAttribute('size');
      expect(heading).not.toHaveAttribute('weight');
      expect(heading).not.toHaveAttribute('variant');
      expect(heading).not.toHaveAttribute('align');
      expect(heading).not.toHaveAttribute('truncate');
    });
  });
});
