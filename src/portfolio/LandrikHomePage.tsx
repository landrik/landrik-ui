import React from 'react';
import { Navbar } from './Navbar';
import { HeroHeading } from './HeroHeading';
import { Footer } from './Footer';

export const LandrikHomePage = ({ children }: { children?: React.ReactNode }) => (
  <>
    <Navbar />
    <main>
      <HeroHeading />
      {children}
    </main>
    <Footer />
  </>
);