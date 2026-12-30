// src/portfolio/Portfolio.stories.tsx
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar';
import { HeroHeading } from './HeroHeading';
import { Footer } from './Footer';
import { LandrikHomePage } from './LandrikHomePage';

const meta: Meta = {
  title: 'Pages/Landrik Portfolio',
  parameters: {
    layout: 'fullscreen', // Removes Storybook's default body padding for full-bleed sections
  },
};

export default meta;
type Story = StoryObj;

/** 1. Full Assembled Page (Best for testing end-to-end flow & Grid Overlay) */
export const FullHomePage: Story = {
  render: () => <LandrikHomePage />,
};

/** 2. Individual Section Stories (Best for isolated visual & responsive checks) */
export const Navigation: Story = {
  render: () => (
    <Navbar
      brandTitle="Landrik"
      brandSubtitle="Code & Design by Landry Karege"
      items={[
        { label: 'Home', href: '#home', active: true },
        { label: 'Profile', href: '#profile' },
        { label: 'Portfolio', href: '#portfolio' },
      ]}
    />
  ),
};

export const Hero: Story = {
  render: () => <HeroHeading />,
};

// export const AboutAndSkills: Story = {
//   render: () => <AboutSection />,
// };

// export const SelectedProjects: Story = {
//   render: () => <ProjectsSection />,
// };

// export const TestimonialsAndContact: Story = {
//   render: () => (
//     <>
//       <TestimonialsSection />
//       <ContactSection />
//     </>
//   ),
// };

export const PageFooter: Story = {
  render: () => <Footer />,
};
