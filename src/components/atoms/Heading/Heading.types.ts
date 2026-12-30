import type { HTMLAttributes, ReactNode } from 'react';
import type { ResponsiveValue } from '@/utils/responsive';

export type HeadingVariant = 'default' | 'primary' | 'secondary' | 'muted';
export type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type HeadingSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl';
export type HeadingWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type HeadingAlign = 'left' | 'center' | 'right';

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: HeadingLevel;
  /** Defaults automatically based on `as` (e.g. h1 -> 4xl, h2 -> 3xl, h3 -> 2xl) */
  size?: ResponsiveValue<HeadingSize>;
  weight?: HeadingWeight;
  variant?: HeadingVariant;
  align?: ResponsiveValue<HeadingAlign>;
  truncate?: boolean;
}
