/**
 * Breakpoint Tokens for Space Design System
 * 
 * Responsive breakpoints matching industry standards (Tailwind, Bootstrap)
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { breakpoints, mediaQuery } from '@spacetrev/design-system/tokens';
 * 
 * const Container = styled.div`
 *   padding: 16px;
 *   
 *   ${mediaQuery.md} {
 *     padding: 24px;
 *   }
 * `;
 * ```
 */

/**
 * Breakpoint values in pixels
 * 
 * Mobile-first approach: base styles apply to all screens,
 * then progressively enhance for larger viewports
 */
export const breakpoints = {
  /** 640px - Small tablets, large phones in landscape */
  sm: 640,
  
  /** 768px - Tablets */
  md: 768,
  
  /** 1024px - Small laptops, tablets in landscape */
  lg: 1024,
  
  /** 1280px - Desktops */
  xl: 1280,
  
  /** 1536px - Large desktops */
  '2xl': 1536,
} as const;

/**
 * Media query helpers for min-width breakpoints
 * 
 * @example
 * ```tsx
 * const Grid = styled.div`
 *   display: grid;
 *   grid-template-columns: 1fr;
 *   
 *   ${mediaQuery.md} {
 *     grid-template-columns: repeat(2, 1fr);
 *   }
 *   
 *   ${mediaQuery.lg} {
 *     grid-template-columns: repeat(3, 1fr);
 *   }
 * `;
 * ```
 */
export const mediaQuery = {
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  '2xl': `@media (min-width: ${breakpoints['2xl']}px)`,
} as const;

/**
 * Max-width media query helpers (for mobile-only styles)
 * 
 * @example
 * ```tsx
 * const MobileNav = styled.nav`
 *   display: block;
 *   
 *   ${mediaQueryMax.md} {
 *     position: fixed;
 *     bottom: 0;
 *   }
 * `;
 * ```
 */
export const mediaQueryMax = {
  sm: `@media (max-width: ${breakpoints.sm - 1}px)`,
  md: `@media (max-width: ${breakpoints.md - 1}px)`,
  lg: `@media (max-width: ${breakpoints.lg - 1}px)`,
  xl: `@media (max-width: ${breakpoints.xl - 1}px)`,
  '2xl': `@media (max-width: ${breakpoints['2xl'] - 1}px)`,
} as const;

/**
 * Range media query helpers (for tablet-only, laptop-only styles)
 * 
 * @example
 * ```tsx
 * const TabletLayout = styled.div`
 *   ${mediaQueryBetween('md', 'lg')} {
 *     // Styles only for tablets (768px - 1023px)
 *   }
 * `;
 * ```
 */
export function mediaQueryBetween(
  minBreakpoint: keyof typeof breakpoints,
  maxBreakpoint: keyof typeof breakpoints
): string {
  return `@media (min-width: ${breakpoints[minBreakpoint]}px) and (max-width: ${breakpoints[maxBreakpoint] - 1}px)`;
}

/**
 * Container max-width constraints for each breakpoint
 * (prevents content from stretching too wide on large screens)
 */
export const containerMaxWidth = {
  sm: breakpoints.sm,
  md: breakpoints.md,
  lg: breakpoints.lg,
  xl: breakpoints.xl,
  '2xl': 1440, // Narrower than 2xl breakpoint for better readability
} as const;

export type Breakpoints = typeof breakpoints;
export type BreakpointKey = keyof Breakpoints;
