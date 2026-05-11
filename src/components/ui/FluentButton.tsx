'use client';

import React from 'react';

import {
  Button,
  type ButtonProps as FluentButtonProps,
} from '@fluentui/react-components';

/**
 * Extended button props with military color variants
 */
interface FluentButtonPropsExtended extends Omit<FluentButtonProps, 'appearance'> {
  /**
   * Military color variant
   */
  readonly variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  /**
   * Button size
   */
  readonly size?: 'small' | 'medium' | 'large';
}

/**
 * Maps custom variants to Fluent UI appearances
 */
const variantToAppearance: Record<string, FluentButtonProps['appearance']> = {
  primary: 'primary',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'transparent',
};

/**
 * Maps custom sizes to Fluent UI sizes
 */
const sizeToFluentSize: Record<string, FluentButtonProps['size']> = {
  small: 'small',
  medium: 'medium',
  large: 'large',
};

/**
 * FluentButton wrapper component
 *
 * Wraps Fluent UI Button with military-themed variants
 * and consistent sizing.
 *
 * @param {FluentButtonPropsExtended} props - Component props
 * @returns {JSX.Element} Styled button
 */
export const FluentButton: React.FC<FluentButtonPropsExtended> = ({
  variant = 'primary',
  size = 'medium',
  children,
  ...rest
}: FluentButtonPropsExtended): JSX.Element => {
  return (
    <Button
      appearance={variantToAppearance[variant]}
      size={sizeToFluentSize[size]}
      {...rest}
    >
      {children}
    </Button>
  );
};

export default FluentButton;
