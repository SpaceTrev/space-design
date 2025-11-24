/**
 * Button Component
 * 
 * Primary action button with variants and sizes
 * 
 * @version 0.1.0
 */

import React from 'react';
import styled from '@emotion/styled';
import type { Theme } from '../../theme/types';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Button variant */
  variant?: ButtonVariant;
  
  /** Button size */
  size?: ButtonSize;
  
  /** Full width button */
  fullWidth?: boolean;
  
  /** Loading state */
  loading?: boolean;
  
  /** Disabled state */
  disabled?: boolean;
  
  /** Optional icon (left side) */
  leftIcon?: React.ReactNode;
  
  /** Optional icon (right side) */
  rightIcon?: React.ReactNode;
  
  /** Children content */
  children: React.ReactNode;
}

const getVariantStyles = (theme: Theme, variant: ButtonVariant) => {
  const variants = {
    primary: `
      background: ${theme.palette.primary[600]};
      color: white;
      border: 2px solid transparent;
      
      &:hover:not(:disabled) {
        background: ${theme.palette.primary[700]};
      }
      
      &:active:not(:disabled) {
        background: ${theme.palette.primary[800]};
      }
    `,
    secondary: `
      background: ${theme.palette.secondary[600]};
      color: white;
      border: 2px solid transparent;
      
      &:hover:not(:disabled) {
        background: ${theme.palette.secondary[700]};
      }
      
      &:active:not(:disabled) {
        background: ${theme.palette.secondary[800]};
      }
    `,
    outline: `
      background: transparent;
      color: ${theme.palette.primary[700]};
      border: 2px solid ${theme.palette.primary[600]};
      
      &:hover:not(:disabled) {
        background: ${theme.palette.primary[50]};
        border-color: ${theme.palette.primary[700]};
      }
      
      &:active:not(:disabled) {
        background: ${theme.palette.primary[100]};
      }
    `,
    ghost: `
      background: transparent;
      color: ${theme.palette.neutral[700]};
      border: 2px solid transparent;
      
      &:hover:not(:disabled) {
        background: ${theme.palette.neutral[100]};
      }
      
      &:active:not(:disabled) {
        background: ${theme.palette.neutral[200]};
      }
    `,
    danger: `
      background: ${theme.palette.semantic.error.text};
      color: white;
      border: 2px solid transparent;
      
      &:hover:not(:disabled) {
        background: #DC2626;
      }
      
      &:active:not(:disabled) {
        background: #B91C1C;
      }
    `,
  };
  
  return variants[variant];
};

const getSizeStyles = (theme: Theme, size: ButtonSize) => {
  const sizes = {
    sm: `
      padding: ${theme.spacing.xs}px ${theme.spacing.sm}px;
      font-size: ${theme.typography.fontSize.sm}px;
      min-height: 32px;
    `,
    md: `
      padding: ${theme.spacing.sm}px ${theme.spacing.base}px;
      font-size: ${theme.typography.fontSize.base}px;
      min-height: 40px;
    `,
    lg: `
      padding: ${theme.spacing.md}px ${theme.spacing.lg}px;
      font-size: ${theme.typography.fontSize.lg}px;
      min-height: 48px;
    `,
  };
  
  return sizes[size];
};

const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth: boolean;
  $loading: boolean;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${p => p.theme.spacing.xs}px;
  font-family: inherit;
  font-weight: ${p => p.theme.typography.fontWeight.semibold};
  border-radius: ${p => p.theme.radius.md}px;
  cursor: pointer;
  transition: all ${p => p.theme.motion.duration.fast}ms ${p => p.theme.motion.easing.easeOut};
  width: ${p => p.$fullWidth ? '100%' : 'auto'};
  box-shadow: ${p => p.theme.shadows.sm};
  
  ${p => getVariantStyles(p.theme, p.$variant)}
  ${p => getSizeStyles(p.theme, p.$size)}
  
  &:hover:not(:disabled) {
    box-shadow: ${p => p.theme.shadows.md};
    transform: translateY(-1px);
  }
  
  &:active:not(:disabled) {
    transform: translateY(0);
    box-shadow: ${p => p.theme.shadows.sm};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  ${p => p.$loading && `
    cursor: wait;
    opacity: 0.7;
  `}
  
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none !important;
  }
`;

const LoadingSpinner = styled.span`
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

/**
 * Button component
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonProps): React.ReactElement {
  return (
    <StyledButton
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      $loading={loading}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoadingSpinner />}
      {!loading && leftIcon}
      {children}
      {!loading && rightIcon}
    </StyledButton>
  );
}
