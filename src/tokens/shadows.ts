/**
 * Shadow Tokens for Space Design System
 * 
 * Six-level elevation system with palette-aware shadow tinting
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { shadows } from '@spacetrev/design-system/tokens';
 * 
 * const Card = styled.div`
 *   box-shadow: ${shadows.md};
 * `;
 * ```
 */

/**
 * Base shadow definitions (neutral, no color tinting)
 * 
 * @accessibility Shadows provide depth cues for UI hierarchy
 */
export const shadows = {
  /** No shadow */
  none: 'none',
  
  /** Subtle shadow for minimal elevation (buttons, inputs) */
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  
  /** Default shadow for cards and containers */
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  
  /** Elevated shadow for dropdowns and popovers */
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  
  /** High elevation for modals and overlays */
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  
  /** Maximum elevation for fullscreen overlays */
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  
  /** Inner shadow for inset/depressed elements */
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
} as const;

/**
 * Palette-aware shadow generator (for colored shadows matching theme)
 * 
 * @param baseColor - Base color from palette (e.g., '#D4744A')
 * @param opacity - Shadow opacity (0-1)
 * @returns CSS box-shadow string with color tinting
 * 
 * @example
 * ```tsx
 * // Generate artisan-tinted shadow
 * const tintedShadow = createColoredShadow('#D4744A', 0.15);
 * // Result: "0 4px 6px -1px rgba(212, 116, 74, 0.15), ..."
 * ```
 */
export function createColoredShadow(baseColor: string, opacity: number = 0.1): string {
  // Convert hex to RGB for rgba() usage
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  return `0 4px 6px -1px rgba(${r}, ${g}, ${b}, ${opacity}), 0 2px 4px -1px rgba(${r}, ${g}, ${b}, ${opacity * 0.6})`;
}

/**
 * Semantic shadow aliases for common UI patterns
 */
export const semanticShadows = {
  /** Button default state */
  button: shadows.sm,
  
  /** Button hover state */
  buttonHover: shadows.md,
  
  /** Card default state */
  card: shadows.md,
  
  /** Card hover state */
  cardHover: shadows.lg,
  
  /** Dropdown/popover */
  dropdown: shadows.lg,
  
  /** Modal overlay */
  modal: shadows.xl,
  
  /** Tooltip */
  tooltip: shadows.md,
  
  /** Sticky header/navigation */
  sticky: shadows.sm,
  
  /** Input field focus state */
  inputFocus: '0 0 0 3px rgba(59, 130, 246, 0.1)',
  
  /** Error input focus state */
  inputError: '0 0 0 3px rgba(239, 68, 68, 0.1)',
} as const;

export type Shadows = typeof shadows;
export type ShadowKey = keyof Shadows;
