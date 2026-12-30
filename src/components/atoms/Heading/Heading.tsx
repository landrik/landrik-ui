import React from "react";
import { StyledHeading } from "./Heading.styled";
import type { HeadingProps } from "./Heading.types";

export const Heading = ({
  as = "h2",
  weight = "bold",
  variant = "default",
  children,
  ...rest
}: HeadingProps) => {
  return (
    <StyledHeading
      as={as}
      weight={weight}
      variant={variant}
      {...rest}
    >
      {children}
    </StyledHeading>
  );
};
