import styled, { css, DefaultTheme } from "styled-components";
import type { TextProps, TextVariant } from "./Text.types";
import { resolveResponsive } from "@/utils/responsive";

const getTextColor = (variant: TextVariant, theme: DefaultTheme): string => {
  switch (variant) {
    case "primary":
      return theme.color.accent.text;
    case "secondary":
      return theme.color.neutral.text;
    case "muted":
    case "subtle":
      return theme.color.text.muted;
    case "error":
      return theme.color.danger.text;
    case "success":
      return theme.color.success.text;
    case "warning":
      return theme.color.warning.text;
    case "default":
    default:
      return theme.color.text.default;
  }
};

const blockedTextProps = new Set([
  "size",
  "weight",
  "align",
  "variant",
  "truncate",
  "lineClamp",
  "italic",
]);

export const StyledText = styled.p.withConfig({
  shouldForwardProp: (prop) => !blockedTextProps.has(prop),
})<TextProps>`
  margin: 0;
  font-family: ${(p) => p.theme.typography.family.sans};
  font-weight: ${(p) => p.theme.typography.weight[p.weight ?? "normal"]};
  line-height: ${(p) => p.theme.typography.lineHeight.normal};
  color: ${(p) => getTextColor(p.variant ?? "default", p.theme)};
  font-style: ${(p) => (p.italic ? "italic" : "normal")};

  ${(p) =>
    resolveResponsive(
      p.size ?? "base",
      p.theme,
      (s) => `font-size: ${p.theme.typography.size[s]};`
    )}

  ${(p) =>
    resolveResponsive(p.align, p.theme, (al) => `text-align: ${al};`)}

  ${(p) =>
    p.truncate &&
    css`
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    `}

  ${(p) =>
    p.lineClamp &&
    css`
      display: -webkit-box;
      -webkit-line-clamp: ${p.lineClamp};
      -webkit-box-orient: vertical;
      overflow: hidden;
    `}
`;
