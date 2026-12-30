import type { HTMLAttributes, ReactNode } from "react";
import type { ResponsiveValue } from "@/utils/responsive";

export type TextVariant = "default" | "primary" | "secondary" | "muted" | "subtle" | "error" | "success" | "warning";
export type TextSize = "xs" | "sm" | "base" | "lg" | "xl";
export type TextWeight = "normal" | "medium" | "semibold" | "bold";
export type TextAlign = "left" | "center" | "right" | "justify";

export interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
  as?: "p" | "span" | "div" | "label";
  size?: ResponsiveValue<TextSize>;
  weight?: TextWeight;
  align?: ResponsiveValue<TextAlign>;
  variant?: TextVariant;
  truncate?: boolean;
  lineClamp?: number;
  italic?: boolean;
}
