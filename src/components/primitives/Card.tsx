/**
 * Card Component
 * 
 * Container component for content grouping
 * 
 * @version 0.1.0
 */

import React from 'react';
import styled from '@emotion/styled';

export interface CardProps {
  /** Card content */
  children: React.ReactNode;
  
  /** Card variant */
  variant?: 'default' | 'elevated' | 'outlined';
  
  /** Padding size */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  
  /** Hover effect */
  hoverable?: boolean;
  
  /** Click handler */
  onClick?: () => void;
  
  /** Custom className */
  className?: string;
}

const StyledCard = styled.div<{
  $variant: 'default' | 'elevated' | 'outlined';
  $padding: 'none' | 'sm' | 'md' | 'lg';
  $hoverable: boolean;
  $clickable: boolean;
}>`
  background: ${p => p.theme.palette.neutral[50]};
  border-radius: ${p => p.theme.radius.lg}px;
  transition: all ${p => p.theme.motion.duration.base}ms ${p => p.theme.motion.easing.easeOut};
  
  ${p => {
    const paddingMap = {
      none: '0',
      sm: `${p.theme.spacing.sm}px`,
      md: `${p.theme.spacing.base}px`,
      lg: `${p.theme.spacing.lg}px`,
    };
    return `padding: ${paddingMap[p.$padding]};`;
  }}
  
  ${p => {
    if (p.$variant === 'elevated') {
      return `box-shadow: ${p.theme.shadows.md};`;
    }
    if (p.$variant === 'outlined') {
      return `border: 1px solid ${p.theme.palette.neutral[200]};`;
    }
    return `border: 1px solid ${p.theme.palette.neutral[100]};`;
  }}
  
  ${p => p.$clickable && `cursor: pointer;`}
  
  ${p => p.$hoverable && `
    &:hover {
      box-shadow: ${p.theme.shadows.lg};
      transform: translateY(-2px);
    }
  `}
  
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    transform: none !important;
  }
`;

export function Card({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  onClick,
  className,
}: CardProps): React.ReactElement {
  return (
    <StyledCard
      $variant={variant}
      $padding={padding}
      $hoverable={hoverable}
      $clickable={!!onClick}
      onClick={onClick}
      className={className}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </StyledCard>
  );
}
