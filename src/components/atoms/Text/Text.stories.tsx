// Text.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';
import { Stack } from '../../layout/Stack';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    as: { control: 'select', options: ['p', 'span', 'div', 'label'] },
    size: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl'] },
    weight: { control: 'select', options: ['normal', 'medium', 'semibold', 'bold'] },
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary', 'muted', 'subtle', 'error', 'success', 'warning'],
    },
    align: { control: 'radio', options: ['left', 'center', 'right', 'justify'] },
    italic: { control: 'boolean' },
    truncate: { control: 'boolean' },
    lineClamp: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Text>;

const sampleText =
  'Design systems provide a shared language of tokens, primitives, and patterns for building consistent user interfaces.';

export const Playground: Story = {
  args: {
    children: sampleText,
  },
};

export const Italic: Story = {
  args: {
    children: sampleText,
    italic: true,
  },
};

export const Variants: Story = {
  render: () => (
    <Stack gap={2}>
      <Text variant="default">Default body text</Text>
      <Text variant="primary">Primary accent text</Text>
      <Text variant="secondary">Secondary neutral text</Text>
      <Text variant="muted">Muted helper text</Text>
      <Text variant="error">Error validation message</Text>
      <Text variant="success">Success confirmation message</Text>
      <Text variant="warning">Warning notice message</Text>
    </Stack>
  ),
};

export const TruncationAndClamp: Story = {
  render: () => (
    <Stack gap={4} style={{ maxWidth: '320px' }}>
      <Text truncate>{sampleText}</Text>
      <Text lineClamp={2}>{sampleText} {sampleText}</Text>
    </Stack>
  ),
};
