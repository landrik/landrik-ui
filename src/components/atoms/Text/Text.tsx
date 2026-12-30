import React, { FC } from 'react';
import { StyledText } from './Text.styled';
import { TextProps } from './Text.types';

export const Text:FC<TextProps> = ({
  as = 'p',
  size = 'base',
  weight = 'normal',
  variant = 'default',
  italic = false,
  children,
  ...rest
}) => {
  return (
    <StyledText
      as={as}
      size={size}
      weight={weight}
      variant={variant}
      italic={italic}
      {...rest}
    >
      {children}
    </StyledText>
  );
};
