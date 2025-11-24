/**
 * Border Radius Tokens for Space Design System
 * 
 * Consistent corner treatments from sharp to fully rounded
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { radius } from '@spacetrev/design-system/tokens';
 * 
 * const Card = styled.div`
 *   border-radius: ${radius.lg}px;
 * `;
 * ```
 */

/**
 * Border radius scale (0px to 9999px)
 */
export const radius = {
  /** 0px - Sharp corners */
  none: 0,
  
  /** 4px - Subtle rounding */
  sm: 4,
  
  /** 8px - Standard rounding (default for most components) */
  md: 8,
  
  /** 12px - Medium rounding for cards */
  lg: 12,
  
  /** 16px - Large rounding for modals */
  xl: 16,
  
  /** 20px - Extra large rounding */
  '2xl': 20,
  
  /** 24px - Maximum discrete rounding */
  '3xl': 24,
  
  /** 9999px - Fully rounded (pills, circular buttons) */
  full: 9999,
} as const;

/**
 * Semantic radius aliases for common UI patterns
 */
export const semanticRadius = {
  /** Button corners */
  button: radius.md,
  
  /** Input field corners */
  input: radius.md,
  
  /** Card corners */
  card: radius.lg,
  
  /** Modal corners */
  modal: radius.xl,
  
  /** Badge/pill corners */
  badge: radius.full,
  
  /** Avatar corners */
  avatar: radius.full,
  
  /** Dropdown corners */
  dropdown: radius.lg,
  
  /** Tooltip corners */
  tooltip: radius.md,
  
  /** Image thumbnails */
  image: radius.lg,
} as const;

export type Radius = typeof radius;
export type RadiusKey = keyof Radius;
