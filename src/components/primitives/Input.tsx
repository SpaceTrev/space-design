'use client';

import React, { forwardRef, useState } from 'react';
import styled from '@emotion/styled';
import type { Theme } from '../../theme/types';
import { Icon } from '../../icons/Icon';
import type { LucideIcon } from 'lucide-react';

// ============================================================================
// Types
// ============================================================================

export type InputVariant = 'default' | 'filled' | 'outlined';
export type InputSize = 'sm' | 'md' | 'lg';
export type InputState = 'default' | 'error' | 'success' | 'warning';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visual style variant */
  variant?: InputVariant;
  /** Size preset */
  size?: InputSize;
  /** Validation state */
  state?: InputState;
  /** Label text */
  label?: string;
  /** Helper text below input */
  helperText?: string;
  /** Error message (sets state to 'error') */
  error?: string;
  /** Icon to display on the left */
  leftIcon?: LucideIcon;
  /** Icon to display on the right */
  rightIcon?: LucideIcon;
  /** Additional content on the left (e.g., prefix like "$") */
  leftAddon?: React.ReactNode;
  /** Additional content on the right (e.g., suffix like "kg") */
  rightAddon?: React.ReactNode;
  /** Full width */
  fullWidth?: boolean;
  /** Required field indicator */
  required?: boolean;
}

// ============================================================================
// Styled Components
// ============================================================================

const InputWrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
`;

const Label = styled.label<{ $required?: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.palette.neutral[900]};
  
  ${({ $required }) =>
    $required &&
    `
    &::after {
      content: ' *';
      color: ${(props: { theme: Theme }) => props.theme.palette.semantic.error.text};
    }
  `}
`;

const InputContainer = styled.div<{
  $variant: InputVariant;
  $size: InputSize;
  $state: InputState;
  $disabled?: boolean;
  $fullWidth?: boolean;
}>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  
  /* Size */
  ${({ theme, $size }) => {
    const sizes = {
      sm: `
        height: 32px;
        padding: 0 ${theme.spacing.sm};
      `,
      md: `
        height: 40px;
        padding: 0 ${theme.spacing.md};
      `,
      lg: `
        height: 48px;
        padding: 0 ${theme.spacing.lg};
      `,
    };
    return sizes[$size];
  }}
  
  /* Variant base styles */
  ${({ theme, $variant, $state, $disabled }) => {
    const getStateColor = (state: InputState) => {
      switch (state) {
        case 'error':
          return theme.palette.semantic.error.border;
        case 'success':
          return theme.palette.semantic.success.border;
        case 'warning':
          return theme.palette.semantic.warning.border;
        default:
          return theme.palette.primary[500];
      }
    };

    const stateColor = getStateColor($state);

    if ($variant === 'filled') {
      return `
        background: ${theme.palette.neutral[100]};
        border: 2px solid transparent;
        border-radius: ${theme.radius.md};
        
        ${
          !$disabled &&
          `
          &:hover {
            background: ${theme.palette.neutral[200]};
          }
          
          &:focus-within {
            background: ${theme.palette.neutral[50]};
            border-color: ${stateColor};
          }
        `
        }
        
        ${
          $disabled &&
          `
          background: ${theme.palette.neutral[100]};
          cursor: not-allowed;
          opacity: 0.5;
        `
        }
        
        ${
          $state !== 'default' &&
          `
          border-color: ${stateColor};
        `
        }
      `;
    }

    if ($variant === 'outlined') {
      return `
        background: ${theme.palette.neutral[50]};
        border: 2px solid ${theme.palette.neutral[300]};
        border-radius: ${theme.radius.md};
        
        ${
          !$disabled &&
          `
          &:hover {
            border-color: ${theme.palette.neutral[400]};
          }
          
          &:focus-within {
            border-color: ${stateColor};
            box-shadow: 0 0 0 3px ${stateColor}20;
          }
        `
        }
        
        ${
          $disabled &&
          `
          background: ${theme.palette.neutral[100]};
          border-color: ${theme.palette.neutral[300]};
          cursor: not-allowed;
          opacity: 0.5;
        `
        }
        
        ${
          $state !== 'default' &&
          `
          border-color: ${stateColor};
        `
        }
      `;
    }

    // Default variant
    return `
      background: ${theme.palette.neutral[50]};
      border: none;
      border-bottom: 2px solid ${theme.palette.neutral[300]};
      border-radius: 0;
      
      ${
        !$disabled &&
        `
        &:hover {
          border-bottom-color: ${theme.palette.neutral[400]};
        }
        
        &:focus-within {
          border-bottom-color: ${stateColor};
        }
      `
      }
      
      ${
        $disabled &&
        `
        background: ${theme.palette.neutral[100]};
        border-bottom-color: ${theme.palette.neutral[300]};
        cursor: not-allowed;
        opacity: 0.5;
      `
      }
      
      ${
        $state !== 'default' &&
        `
        border-bottom-color: ${stateColor};
      `
      }
    `;
  }}
  
  transition: all ${({ theme }) => theme.motion.duration.fast}
    ${({ theme }) => theme.motion.easing.easeInOut};
`;

const StyledInput = styled.input<{ $size: InputSize }>`
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: ${({ theme }) => theme.palette.neutral[900]};
  font-family: inherit;
  
  ${({ theme, $size }) => {
    const sizes = {
      sm: `font-size: ${theme.typography.fontSize.sm};`,
      md: `font-size: ${theme.typography.fontSize.base};`,
      lg: `font-size: ${theme.typography.fontSize.lg};`,
    };
    return sizes[$size];
  }}
  
  &::placeholder {
    color: ${({ theme }) => theme.palette.neutral[400]};
  }
  
  &:disabled {
    cursor: not-allowed;
    color: ${({ theme }) => theme.palette.neutral[500]};
  }
`;

const Addon = styled.span`
  color: ${({ theme }) => theme.palette.neutral[600]};
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  white-space: nowrap;
  user-select: none;
`;

const HelperText = styled.span<{ $state: InputState }>`
  font-size: ${({ theme }) => theme.typography.fontSize.xs};
  color: ${({ theme, $state }) => {
    switch ($state) {
      case 'error':
        return theme.palette.semantic.error.text;
      case 'success':
        return theme.palette.semantic.success.text;
      case 'warning':
        return theme.palette.semantic.warning.text;
      default:
        return theme.palette.neutral[600];
    }
  }};
`;

// ============================================================================
// Component
// ============================================================================

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      state: stateProp,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      leftAddon,
      rightAddon,
      fullWidth,
      required,
      disabled,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    // Error takes precedence over state
    const state: InputState = error ? 'error' : stateProp || 'default';
    const displayHelperText = error || helperText;

    return (
      <InputWrapper $fullWidth={fullWidth}>
        {label && <Label $required={required}>{label}</Label>}

        <InputContainer
          $variant={variant}
          $size={size}
          $state={state}
          $disabled={disabled}
          $fullWidth={fullWidth}
        >
          {leftAddon && <Addon>{leftAddon}</Addon>}
          {leftIcon && (
            <Icon
              icon={leftIcon}
              size={size}
              color={disabled ? 'neutral' : isFocused ? 'primary' : 'neutral'}
            />
          )}

          <StyledInput
            ref={ref}
            $size={size}
            disabled={disabled}
            required={required}
            onFocus={(e) => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            {...props}
          />

          {rightIcon && (
            <Icon
              icon={rightIcon}
              size={size}
              color={disabled ? 'neutral' : isFocused ? 'primary' : 'neutral'}
            />
          )}
          {rightAddon && <Addon>{rightAddon}</Addon>}
        </InputContainer>

        {displayHelperText && <HelperText $state={state}>{displayHelperText}</HelperText>}
      </InputWrapper>
    );
  }
);

Input.displayName = 'Input';
