/**
 * Typography Tokens for Space Design System
 * 
 * Comprehensive type scale with calculated line heights and semantic aliases
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { fontSize, fontWeight } from '@spacetrev/design-system/tokens';
 * 
 * const Heading = styled.h1`
 *   font-size: ${fontSize['4xl']}px;
 *   line-height: ${lineHeight['4xl']};
 *   font-weight: ${fontWeight.bold};
 * `;
 * ```
 */

/**
 * Font size scale (12px to 60px)
 */
export const fontSize = {
  /** 12px */
  xs: 12,
  /** 14px */
  sm: 14,
  /** 16px - Base size */
  base: 16,
  /** 18px */
  lg: 18,
  /** 20px */
  xl: 20,
  /** 24px */
  '2xl': 24,
  /** 30px */
  '3xl': 30,
  /** 36px */
  '4xl': 36,
  /** 48px */
  '5xl': 48,
  /** 60px */
  '6xl': 60,
} as const;

/**
 * Line height scale (optimized for each font size)
 */
export const lineHeight = {
  xs: 1.4,
  sm: 1.5,
  base: 1.5,
  lg: 1.6,
  xl: 1.6,
  '2xl': 1.4,
  '3xl': 1.3,
  '4xl': 1.2,
  '5xl': 1.1,
  '6xl': 1.1,
} as const;

/**
 * Font weight scale
 */
export const fontWeight = {
  light: 300,
  normal: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
  extrabold: 800,
  black: 900,
} as const;

/**
 * Letter spacing scale (for different font sizes)
 * Negative values for headings, positive for small text
 */
export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const;

/**
 * Font family stacks with system font fallbacks
 */
export const fontFamily = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  serif: 'Georgia, "Times New Roman", Times, serif',
  mono: '"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace',
} as const;

/**
 * Semantic typography aliases for common text patterns
 * 
 * @version 0.1.0
 * @accessibility All sizes maintain minimum 4.5:1 contrast ratio for body text
 */
export const semanticTypography = {
  /** Large display heading (60px) */
  displayLarge: {
    fontSize: fontSize['6xl'],
    lineHeight: lineHeight['6xl'],
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.tighter,
  },
  /** Medium display heading (48px) */
  displayMedium: {
    fontSize: fontSize['5xl'],
    lineHeight: lineHeight['5xl'],
    fontWeight: fontWeight.extrabold,
    letterSpacing: letterSpacing.tight,
  },
  /** H1 heading (36px) */
  headingLarge: {
    fontSize: fontSize['4xl'],
    lineHeight: lineHeight['4xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.tight,
  },
  /** H2 heading (30px) */
  headingMedium: {
    fontSize: fontSize['3xl'],
    lineHeight: lineHeight['3xl'],
    fontWeight: fontWeight.bold,
    letterSpacing: letterSpacing.normal,
  },
  /** H3 heading (24px) */
  headingSmall: {
    fontSize: fontSize['2xl'],
    lineHeight: lineHeight['2xl'],
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  /** H4 heading (20px) */
  headingXSmall: {
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.normal,
  },
  /** Large body text (18px) */
  bodyLarge: {
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  /** Standard body text (16px) */
  body: {
    fontSize: fontSize.base,
    lineHeight: lineHeight.base,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  /** Small body text (14px) */
  bodySmall: {
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.normal,
  },
  /** Caption text (12px) */
  caption: {
    fontSize: fontSize.xs,
    lineHeight: lineHeight.xs,
    fontWeight: fontWeight.normal,
    letterSpacing: letterSpacing.wide,
  },
  /** Button text (16px) */
  button: {
    fontSize: fontSize.base,
    lineHeight: 1,
    fontWeight: fontWeight.semibold,
    letterSpacing: letterSpacing.wide,
  },
  /** Label text (14px) */
  label: {
    fontSize: fontSize.sm,
    lineHeight: 1.2,
    fontWeight: fontWeight.medium,
    letterSpacing: letterSpacing.normal,
  },
} as const;

export type FontSize = typeof fontSize;
export type FontSizeKey = keyof FontSize;
export type FontWeight = typeof fontWeight;
export type FontWeightKey = keyof FontWeight;
