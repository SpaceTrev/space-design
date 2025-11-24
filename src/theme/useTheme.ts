/**
 * useTheme Hook
 * 
 * Access current theme with full TypeScript autocomplete
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { useTheme } from '@spacetrev/design-system/theme';
 * 
 * function MyComponent() {
 *   const theme = useTheme();
 *   
 *   return (
 *     <div style={{ 
 *       color: theme.palette.primary[600],
 *       padding: theme.spacing.base 
 *     }}>
 *       Themed content
 *     </div>
 *   );
 * }
 * ```
 */

import { useTheme as useEmotionTheme } from '@emotion/react';
import type { Theme } from './types';

/**
 * Hook to access current theme
 * 
 * @returns Current theme object with full TypeScript support
 * @throws Error if used outside ThemeProvider
 */
export function useTheme(): Theme {
  const theme = useEmotionTheme();
  
  if (!theme) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return theme as Theme;
}
