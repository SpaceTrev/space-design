/**
 * Badge Component
 * 
 * Small status/label indicator
 * 
 * @version 0.1.0
 */

import React from 'react';
import styled from '@emotion/styled';

export type BadgeVariant = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  /** Badge content */
  children: React.ReactNode;
  
  /** Badge variant */
  variant?: BadgeVariant;
  
  /** Badge size */
  size?: BadgeSize;
  
  /** Custom className */
  className?: string;
}

const StyledBadge = styled.span<{
  $variant: BadgeVariant;
  $size: BadgeSize;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${p => p.theme.radius.full}px;
  font-weight: ${p => p.theme.typography.fontWeight.medium};
  line-height: 1;
  
  ${p => {
    const sizeMap = {
      sm: `
        padding: ${p.theme.spacing.xs / 2}px ${p.theme.spacing.xs}px;
        font-size: ${p.theme.typography.fontSize.xs}px;
      `,
      md: `
        padding: ${p.theme.spacing.xs}px ${p.theme.spacing.sm}px;
        font-size: ${p.theme.typography.fontSize.sm}px;
      `,
      lg: `
        padding: ${p.theme.spacing.sm}px ${p.theme.spacing.base}px;
        font-size: ${p.theme.typography.fontSize.base}px;
      `,
    };
    return sizeMap[p.$size];
  }}
  
  ${p => {
    const variantMap = {
      primary: `
        background: ${p.theme.palette.primary[100]};
        color: ${p.theme.palette.primary[800]};
        border: 1px solid ${p.theme.palette.primary[200]};
      `,
      secondary: `
        background: ${p.theme.palette.secondary[100]};
        color: ${p.theme.palette.secondary[800]};
        border: 1px solid ${p.theme.palette.secondary[200]};
      `,
      success: `
        background: ${p.theme.palette.semantic.success.bg};
        color: ${p.theme.palette.semantic.success.text};
        border: 1px solid ${p.theme.palette.semantic.success.border};
      `,
      warning: `
        background: ${p.theme.palette.semantic.warning.bg};
        color: ${p.theme.palette.semantic.warning.text};
        border: 1px solid ${p.theme.palette.semantic.warning.border};
      `,
      error: `
        background: ${p.theme.palette.semantic.error.bg};
        color: ${p.theme.palette.semantic.error.text};
        border: 1px solid ${p.theme.palette.semantic.error.border};
      `,
      neutral: `
        background: ${p.theme.palette.neutral[100]};
        color: ${p.theme.palette.neutral[700]};
        border: 1px solid ${p.theme.palette.neutral[200]};
      `,
    };
    return variantMap[p.$variant];
  }}
`;

export function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  className,
}: BadgeProps): React.ReactElement {
  return (
    <StyledBadge $variant={variant} $size={size} className={className}>
      {children}
    </StyledBadge>
  );
}
