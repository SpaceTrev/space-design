/**
 * Motion Tokens for Space Design System
 * 
 * Animation durations and easing functions for consistent motion
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { duration, easing } from '@spacetrev/design-system/tokens';
 * 
 * const Button = styled.button`
 *   transition: all ${duration.base}ms ${easing.easeOut};
 * `;
 * ```
 */

/**
 * Animation duration scale (100ms to 500ms)
 * 
 * @accessibility Respects prefers-reduced-motion media query
 */
export const duration = {
  /** 100ms - Instant feedback (hover states, tooltips) */
  instant: 100,
  
  /** 150ms - Fast transitions (button clicks, input focus) */
  fast: 150,
  
  /** 200ms - Base transition (default for most interactions) */
  base: 200,
  
  /** 300ms - Slow transitions (modals, drawers) */
  slow: 300,
  
  /** 500ms - Slower transitions (page transitions, complex animations) */
  slower: 500,
} as const;

/**
 * Easing functions for natural motion
 * 
 * @see https://easings.net for visualizations
 */
export const easing = {
  /** Ease in - Accelerates into motion (good for exits) */
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  
  /** Ease out - Decelerates into position (good for entrances) */
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  
  /** Ease in-out - Smooth start and end (good for general transitions) */
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  
  /** Spring - Bouncy, energetic motion (good for playful interactions) */
  spring: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
  
  /** Linear - Constant speed (good for loading spinners, progress bars) */
  linear: 'linear',
} as const;

/**
 * Semantic motion aliases for common UI patterns
 */
export const semanticMotion = {
  /** Button hover/active states */
  button: {
    duration: duration.fast,
    easing: easing.easeOut,
  },
  
  /** Input focus states */
  input: {
    duration: duration.fast,
    easing: easing.easeOut,
  },
  
  /** Dropdown/popover entrance */
  dropdown: {
    duration: duration.base,
    easing: easing.easeOut,
  },
  
  /** Modal entrance */
  modal: {
    duration: duration.slow,
    easing: easing.easeOut,
  },
  
  /** Tooltip appearance */
  tooltip: {
    duration: duration.fast,
    easing: easing.easeOut,
  },
  
  /** Page transitions */
  page: {
    duration: duration.slower,
    easing: easing.easeInOut,
  },
  
  /** Drawer slide-in */
  drawer: {
    duration: duration.slow,
    easing: easing.easeOut,
  },
  
  /** Toast notification entrance */
  toast: {
    duration: duration.base,
    easing: easing.spring,
  },
} as const;

/**
 * CSS transition helper for consistent motion
 * 
 * @param properties - CSS properties to transition (comma-separated)
 * @param durationMs - Duration in milliseconds
 * @param easingFn - Easing function
 * @returns CSS transition string
 * 
 * @example
 * ```tsx
 * const Button = styled.button`
 *   ${transition('background-color, transform', duration.fast, easing.easeOut)}
 * `;
 * // Result: "transition: background-color 150ms cubic-bezier(0, 0, 0.2, 1), transform 150ms cubic-bezier(0, 0, 0.2, 1);"
 * ```
 */
export function transition(
  properties: string,
  durationMs: number = duration.base,
  easingFn: string = easing.easeOut
): string {
  const props = properties.split(',').map(p => p.trim());
  return `transition: ${props.map(p => `${p} ${durationMs}ms ${easingFn}`).join(', ')};`;
}

/**
 * Reduced motion utility (respects user preference)
 * 
 * @returns CSS media query string for prefers-reduced-motion
 * 
 * @example
 * ```tsx
 * const AnimatedDiv = styled.div`
 *   transition: transform ${duration.base}ms ${easing.easeOut};
 *   
 *   ${reducedMotion()} {
 *     transition: none;
 *   }
 * `;
 * ```
 */
export function reducedMotion(): string {
  return '@media (prefers-reduced-motion: reduce)';
}

export type Duration = typeof duration;
export type DurationKey = keyof Duration;
export type Easing = typeof easing;
export type EasingKey = keyof Easing;
