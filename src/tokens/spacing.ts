/**
 * Spacing Tokens for Space Design System
 * 
 * 4px base scale with semantic aliases for common use cases
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { spacing } from '@spacetrev/design-system/tokens';
 * 
 * const Button = styled.button`
 *   padding: ${spacing.md}px ${spacing.lg}px;
 *   margin-bottom: ${spacing.xl}px;
 * `;
 * ```
 */

export const spacing = {
  /** 4px */
  xs: 4,
  /** 8px */
  sm: 8,
  /** 12px */
  md: 12,
  /** 16px - Base unit */
  base: 16,
  /** 20px */
  lg: 20,
  /** 24px */
  xl: 24,
  /** 32px */
  '2xl': 32,
  /** 48px */
  '3xl': 48,
  /** 64px */
  '4xl': 64,
  /** 80px */
  '5xl': 80,
  /** 96px */
  '6xl': 96,
} as const;

/**
 * Semantic spacing aliases for common component patterns
 * 
 * @version 0.1.0
 */
export const semanticSpacing = {
  /** Padding for small buttons and inputs */
  buttonPaddingSmall: `${spacing.sm}px ${spacing.md}px`,
  /** Padding for medium buttons and inputs */
  buttonPadding: `${spacing.md}px ${spacing.xl}px`,
  /** Padding for large buttons and inputs */
  buttonPaddingLarge: `${spacing.base}px ${spacing['2xl']}px`,
  /** Padding for cards */
  cardPadding: `${spacing.xl}px`,
  /** Padding for card headers */
  cardHeaderPadding: `${spacing.lg}px ${spacing.xl}px`,
  /** Gap between card sections */
  cardGap: `${spacing.lg}px`,
  /** Padding for modals */
  modalPadding: `${spacing['2xl']}px`,
  /** Gap between form fields */
  formFieldGap: `${spacing.lg}px`,
  /** Padding for sections */
  sectionPadding: `${spacing['3xl']}px ${spacing.base}px`,
  /** Gap between grid items */
  gridGap: `${spacing.xl}px`,
  /** Gap between list items */
  listGap: `${spacing.md}px`,
} as const;

export type Spacing = typeof spacing;
export type SpacingKey = keyof Spacing;
