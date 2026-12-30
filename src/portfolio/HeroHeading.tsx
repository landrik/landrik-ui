import React from 'react';
import { Box, Container, Stack, Heading, Text } from '@landrik/ui';

export interface HeroHeadingProps {
  name?: string;
  rolePrefix?: string;
  roleHighlight?: string;
  intro?: string;
}

export const HeroHeading = ({
  name = 'Landry Karege',
  rolePrefix = "I'm a",
  roleHighlight = 'UX/UI Designer, front-end developer & free thinker',
  intro = 'UI developer based in London, England â€” crafting interactive web experiences and scalable user interfaces.',
}: HeroHeadingProps) => {
  return (
    <Box
      as="section"
      id="home"
      background="subtle"
      paddingY={{ base: 8, md: 12 }}
    >
      <Container maxWidth="lg" paddingX={4}>
        <Stack gap={4}>
          <Text size="sm" weight="semibold" variant="primary">
            PORTFOLIO &amp; DESIGN ENGINEERING
          </Text>

          <Heading
            as="h1"
            size={{ base: '3xl', md: '5xl' }}
            weight="bold"
            variant="default"
          >
            {name}
          </Heading>

          <Heading
            as="h2"
            size={{ base: 'xl', md: '2xl' }}
            weight="medium"
            variant="muted"
          >
            {rolePrefix}{' '}
            <Text as="span" size="xl" weight="semibold" variant="primary" italic>
              {roleHighlight}
            </Text>
          </Heading>

          {intro && (
            <Text
              size="lg"
              variant="secondary"
              style={{ maxWidth: '640px' }}
            >
              {intro}
            </Text>
          )}
        </Stack>
      </Container>
    </Box>
  );
};
