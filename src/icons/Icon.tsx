/**
 * Icon Component
 * 
 * Wrapper for Lucide icons with theme-aware sizing and coloring
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { Icon } from '@spacetrev/design-system/icons';
 * import { ShoppingCart, User } from 'lucide-react';
 * 
 * <Icon icon={ShoppingCart} size="md" />
 * <Icon icon={User} size="lg" color="primary" />
 * ```
 */

import React from 'react';
import type { LucideIcon } from 'lucide-react';
import styled from '@emotion/styled';
import { useTheme } from '../theme/useTheme';

export type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export type IconColor = 'primary' | 'secondary' | 'accent' | 'neutral' | 'success' | 'warning' | 'error' | 'info' | 'inherit';

export interface IconProps {
  /** Lucide icon component */
  icon: LucideIcon;
  
  /** Icon size (maps to spacing scale) */
  size?: IconSize;
  
  /** Icon color (maps to palette) */
  color?: IconColor;
  
  /** Custom className */
  className?: string;
  
  /** ARIA label for accessibility */
  'aria-label'?: string;
  
  /** Click handler */
  onClick?: () => void;
}

const sizeMap: Record<IconSize, number> = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 40,
  '2xl': 48,
};

const StyledIconWrapper = styled.span<{ $clickable: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: ${p => p.$clickable ? 'pointer' : 'default'};
  
  ${p => p.$clickable && `
    &:hover {
      opacity: 0.8;
    }
    
    &:active {
      opacity: 0.6;
    }
  `}
`;

/**
 * Icon component with theme integration
 */
export function Icon({
  icon: LucideIconComponent,
  size = 'md',
  color = 'inherit',
  className,
  'aria-label': ariaLabel,
  onClick,
}: IconProps): React.ReactElement {
  const theme = useTheme();
  const iconSize = sizeMap[size];
  
  // Resolve color from theme
  const getColor = (): string => {
    if (color === 'inherit') return 'currentColor';
    if (color === 'neutral') return theme.palette.neutral[700];
    if (['success', 'warning', 'error', 'info'].includes(color)) {
      return theme.palette.semantic[color as 'success' | 'warning' | 'error' | 'info'].text;
    }
    return theme.palette[color as 'primary' | 'secondary' | 'accent'][600];
  };
  
  return (
    <StyledIconWrapper 
      className={className}
      $clickable={!!onClick}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      aria-label={ariaLabel}
    >
      <LucideIconComponent 
        size={iconSize} 
        color={getColor()}
        strokeWidth={2}
      />
    </StyledIconWrapper>
  );
}
