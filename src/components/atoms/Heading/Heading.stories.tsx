import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Heading } from "./Heading";
import { Stack } from "../../layout/Stack";

const meta: Meta<typeof Heading> = {
  title: "Components/Heading",
  component: Heading,
  parameters: {
    layout: 'centered',
  },
  tags: ["autodocs"],
  argTypes: {
    as: { control: "select", options: ["h1", "h2", "h3", "h4", "h5", "h6"] },
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl"],
    },
    weight: {
      control: "select",
      options: ["normal", "medium", "semibold", "bold"],
    },
    variant: {
      control: "select",
      options: ["default", "primary", "secondary", "muted"],
    },
    align: { control: "radio", options: ["left", "center", "right"] },
    truncate: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Heading>;

export const Playground: Story = {
  args: {
    as: "h2",
    variant: "default",
    children: "Heading Component Specimen",
  },
};

export const SemanticLevels: Story = {
  render: () => (
    <Stack gap={4}>
      <Heading as="h1">Heading 1 (Auto 4xl)</Heading>
      <Heading as="h2">Heading 2 (Auto 3xl)</Heading>
      <Heading as="h3">Heading 3 (Auto 2xl)</Heading>
      <Heading as="h4">Heading 4 (Auto xl)</Heading>
      <Heading as="h5">Heading 5 (Auto lg)</Heading>
      <Heading as="h6">Heading 6 (Auto base)</Heading>
    </Stack>
  ),
};

export const VariantsAndResponsive: Story = {
  render: () => (
    <Stack gap={3}>
      <Heading as="h2" size={{ base: "xl", md: "3xl", lg: "4xl" }}>
        Responsive Display Heading (xl → 3xl → 4xl)
      </Heading>
      <Heading as="h3" variant="primary">Primary Accent Heading</Heading>
      <Heading as="h3" variant="secondary">Secondary Heading</Heading>
      <Heading as="h3" variant="muted">Muted Heading</Heading>
    </Stack>
  ),
};

export const HeroHeading: Story = {
  render: () => (
    <Stack gap={3}>
      <Heading as="h1" size="4xl" align="center">
        Build amazing products
      </Heading>
      <Heading as='h2' size='lg' weight='normal' align='center'>
        Create beautiful user interfaces with our design system
      </Heading>
    </Stack>
  )
}