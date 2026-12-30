import styled, { css, DefaultTheme } from "styled-components";
import type {
  HeadingProps,
  HeadingLevel,
  HeadingSize,
  HeadingVariant,
} from "./Heading.types";
import { resolveResponsive } from "@/utils/responsive";

export const defaultLevelSize: Record<HeadingLevel, HeadingSize> = {
  h1: "4xl",
  h2: "3xl",
  h3: "2xl",
  h4: "xl",
  h5: "lg",
  h6: "base",
};

const getHeadingColor = (
  variant: HeadingVariant,
  theme: DefaultTheme
): string => {
  switch (variant) {
    case "primary":
      return theme.color.accent.text;
    case "secondary":
      return theme.color.neutral.text;
    case "muted":
      return theme.color.text.muted;
    case "default":
    default:
      return theme.color.text.default;
  }
};

const blockedHeadingProps = new Set([
  "size",
  "weight",
  "variant",
  "align",
  "truncate",
]);

export const StyledHeading = styled.h2.withConfig({
  shouldForwardProp: (prop) => !blockedHeadingProps.has(prop),
})<HeadingProps>`
  margin: 0;
  font-family: ${(p) => p.theme.typography.family.sans};
  font-weight: ${(p) => p.theme.typography.weight[p.weight ?? "bold"]};
  line-height: ${(p) => p.theme.typography.lineHeight.tight};
  letter-spacing: ${(p) => p.theme.typography.letterSpacing.tight};
  color: ${(p) => getHeadingColor(p.variant ?? "default", p.theme)};

  ${(p) => {
    const fallbackSize = defaultLevelSize[(p.as ?? "h2") as HeadingLevel];
    return resolveResponsive(
      p.size ?? fallbackSize,
      p.theme,
      (s) => `font-size: ${p.theme.typography.size[s]};`
    );
  }}

  ${(p) => resolveResponsive(p.align, p.theme, (al) => `text-align: ${al};`)}

  ${(p) =>
    p.truncate &&
    css`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `}
`;
