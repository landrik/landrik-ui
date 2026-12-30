import React from 'react';
import styled from 'styled-components';
import { Box, Container, Grid, Stack, Text } from '@/components';

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface NavbarProps {
  brandTitle?: string;
  brandSubtitle?: string;
  items?: NavItem[];
}

const NavLink = styled.a<{ $active?: boolean }>`
  text-decoration: none;
  font-family: ${(p) => p.theme.typography.family.sans};
  font-size: ${(p) => p.theme.typography.size.sm};
  font-weight: ${(p) =>
    p.$active
      ? p.theme.typography.weight.bold
      : p.theme.typography.weight.medium};
  color: ${(p) =>
    p.$active ? p.theme.color.accent.text : p.theme.color.text.default};
  padding: ${(p) => `${p.theme.spacing[2]}px ${p.theme.spacing[3]}px`};
  border-radius: ${(p) => p.theme.radius.sm};
  transition: color 0.15s ease, background-color 0.15s ease;

  &:hover {
    color: ${(p) => p.theme.color.accent.text};
    background-color: ${(p) => p.theme.color.accent.bgSubtle};
  }
`;

const defaultNavItems: NavItem[] = [
  { label: 'Home', href: '#home', active: true },
  { label: 'Profile', href: '#profile' },
  { label: 'Portfolio', href: '#portfolio' },
];

export const Navbar = ({
  brandTitle = 'Landrik',
  brandSubtitle = 'Code & Design by Landry Karege',
  items = defaultNavItems,
}: NavbarProps) => {
  return (
    <Box
      as="header"
      background="surface"
      paddingY={4}
      style={{
        borderBottom: '1px solid rgba(148, 163, 184, 0.25)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <Container maxWidth="lg" paddingX={4}>
        <Grid
          columns={{ base: 1, md: '1fr auto' }}
          areas={{ base: ['Brand', 'Nav'], md: ['Brand Nav'] }}
          gap={4}
          style={{ alignItems: 'center' }}
        >
          <Grid gridArea="Brand">
            <Stack
              direction={{ base: 'vertical', sm: 'horizontal' }}
              gap={2}
              align="baseline"
            >
              <Text as="span" size="xl" weight="bold" variant="primary">
                {brandTitle}
              </Text>
              <Text as="span" size="sm" variant="muted">
                || {brandSubtitle}
              </Text>
            </Stack>
          </Grid>

          <Grid gridArea="Nav">
            <nav aria-label="Primary navigation">
              <Stack direction="horizontal" gap={2} wrap>
                {items.map((item) => (
                  <NavLink
                    key={item.href}
                    href={item.href}
                    $active={item.active}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </Stack>
            </nav>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
