import React from 'react';
import styled from 'styled-components';
import { Box, Container, Grid, Stack, Heading, Text } from '@/components';

export interface FooterProps {
  copyrightName?: string;
  addressLines?: string[];
  phone?: string;
  email?: string;
}

const FooterLink = styled.a`
  color: ${(p) => p.theme.color.accent.text};
  text-decoration: none;
  font-family: ${(p) => p.theme.typography.family.sans};
  font-size: ${(p) => p.theme.typography.size.sm};

  &:hover {
    text-decoration: underline;
  }
`;

export const Footer = ({
  copyrightName = 'Landry Karege',
  addressLines = ['60th Floor', '20-62 Southbury Road', 'London', 'EN1 1YB'],
  phone = '07500112233',
  email = 'hello@landrik.com',
}: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      as="footer"
      background="surface"
      paddingY={8}
      style={{ borderTop: '1px solid rgba(148, 163, 184, 0.25)' }}
    >
      <Container maxWidth="lg" paddingX={4}>
        <Stack gap={6}>
          <Grid columns={{ base: 1, md: 6 }} gap={6}>
            {/* Brand & Tagline (3 columns) */}
            <Grid colSpan={{ base: 1, md: 3 }}>
              <Stack gap={2}>
                <Heading as="h3" size="lg" variant="primary">
                  Landrik
                </Heading>
                <Text size="sm" variant="muted" style={{ maxWidth: '360px' }}>
                  Interactive Web &amp; UI Design and front-end development.
                  Let&apos;s start something great together.
                </Text>
              </Stack>
            </Grid>

            {/* Studio Address (2 columns) */}
            <Grid colSpan={{ base: 1, md: 2 }}>
              <Stack gap={1}>
                <Text size="sm" weight="semibold">
                  Location
                </Text>
                {addressLines.map((line) => (
                  <Text key={line} size="sm" variant="muted">
                    {line}
                  </Text>
                ))}
              </Stack>
            </Grid>

            {/* Direct Contact (1 column) */}
            <Grid colSpan={{ base: 1, md: 1 }}>
              <Stack gap={2}>
                <Text size="sm" weight="semibold">
                  Contact
                </Text>
                <FooterLink href={`tel:${phone.replace(/\s+/g, '')}`}>
                  {phone}
                </FooterLink>
                <FooterLink href={`mailto:${email}`}>{email}</FooterLink>
              </Stack>
            </Grid>
          </Grid>

          {/* Bottom Copyright Bar */}
          <Box
            paddingY={4}
            style={{ borderTop: '1px solid rgba(148, 163, 184, 0.2)' }}
          >
            <Stack
              direction={{ base: 'vertical', sm: 'horizontal' }}
              justify="space-between"
              align="center"
              gap={2}
            >
              <Text size="xs" variant="muted">
                &copy; {currentYear} | Handcrafted with &hearts; by {copyrightName}.
              </Text>
              <Text size="xs" variant="muted">
                Built with @landrik/ui
              </Text>
            </Stack>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};
