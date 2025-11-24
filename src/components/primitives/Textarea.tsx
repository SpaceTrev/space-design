'use client';

import React, { forwardRef } from 'react';
import styled from '@emotion/styled';
import type { InputSize, InputState } from './Input';

// ============================================================================
// Types
// ============================================================================

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visual style variant */
  variant?: 'default' | 'filled' | 'outlined';
  /** Size preset */
  size?: InputSize;
  /** Validation state */
  state?: InputState;
  /** Label text */
  label?: string;
  /** Helper text below textarea */
  helperText?: string;
  /** Error message (sets state to 'error') */
  error?: string;
  /** Full width */
  fullWidth?: boolean;
  /** Required field indicator */
  required?: boolean;
  /** Resize behavior */
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

// ============================================================================
// Styled Components
// ============================================================================

const TextareaWrapper = styled.div<{ $fullWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
`;

const Label = styled.label<{ $required?: boolean }>`
  font-size: ${({ theme }) => theme.typography.fontSize.sm};
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  color: ${({ theme }) => theme.palette.neutral[900]};
  
  ${({ $required, theme }) =>
    $required &&
    `
    &::after {
      content: ' *';
      color: ${theme.palette.semantic.error.text};
    }
  `}
`;

const StyledTextarea = styled.textarea<{
  $variant: 'default' | 'filled' | 'outlined';
  $size: InputSize;
  $state: InputState;
  $fullWidth?: boolean;
  $resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}>`
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
  font-family: inherit;
  color: ${({ theme }) => theme.palette.neutral[900]};
  resize: ${({ $resize }) => $resize || 'vertical'};
  min-height: 80px;
  
  /* Size */
  ${({ theme, $size }) => {
    const sizes = {
      sm: `
        padding: ${theme.spacing.sm};
        font-size: ${theme.typography.fontSize.sm}px;
      `,
      md: `
        padding: ${theme.spacing.md};
        font-size: ${theme.typography.fontSize.base}px;
      `,
      lg: `
        padding: ${theme.spacing.lg};
        font-size: ${theme.typography.fontSize.lg}px;
      `,
    };
    return sizes[$size];
  }}
  
  /* Variant base styles */
  ${({ theme, $variant, $state, disabled }) => {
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
          !disabled &&
          `
          &:hover {
            background: ${theme.palette.neutral[200]};
          }
          
          &:focus {
            background: ${theme.palette.neutral[50]};
            border-color: ${stateColor};
            outline: none;
          }
        `
        }
        
        ${
          disabled &&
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
          !disabled &&
          `
          &:hover {
            border-color: ${theme.palette.neutral[400]};
          }
          
          &:focus {
            border-color: ${stateColor};
            box-shadow: 0 0 0 3px ${stateColor}20;
            outline: none;
          }
        `
        }
        
        ${
          disabled &&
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
        !disabled &&
        `
        &:hover {
          border-bottom-color: ${theme.palette.neutral[400]};
        }
        
        &:focus {
          border-bottom-color: ${stateColor};
          outline: none;
        }
      `
      }
      
      ${
        disabled &&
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
  
  transition: all ${({ theme }) => theme.motion.duration.fast}ms
    ${({ theme }) => theme.motion.easing.easeInOut};
  
  &::placeholder {
    color: ${({ theme }) => theme.palette.neutral[400]};
  }
  
  &:disabled {
    cursor: not-allowed;
    color: ${({ theme }) => theme.palette.neutral[500]};
  }
`;

const HelperText = styled.span<{ $state: InputState }>`
  font-size: ${({ theme }) => theme.typography.fontSize.xs}px;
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

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      variant = 'outlined',
      size = 'md',
      state: stateProp,
      label,
      helperText,
      error,
      fullWidth,
      required,
      resize = 'vertical',
      ...props
    },
    ref
  ) => {
    const state: InputState = error ? 'error' : stateProp || 'default';
    const displayHelperText = error || helperText;

    return (
      <TextareaWrapper $fullWidth={fullWidth}>
        {label && <Label $required={required}>{label}</Label>}

        <StyledTextarea
          ref={ref}
          $variant={variant}
          $size={size}
          $state={state}
          $fullWidth={fullWidth}
          $resize={resize}
          required={required}
          {...props}
        />

        {displayHelperText && <HelperText $state={state}>{displayHelperText}</HelperText>}
      </TextareaWrapper>
    );
  }
);

Textarea.displayName = 'Textarea';
