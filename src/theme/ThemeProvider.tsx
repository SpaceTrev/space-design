/**
 * Theme Provider Component
 * 
 * Emotion ThemeProvider wrapper with theme resolution
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { ThemeProvider, createTheme } from '@spacetrev/design-system/theme';
 * 
 * function App() {
 *   return (
 *     <ThemeProvider theme={{ palette: 'artisan' }}>
 *       <YourApp />
 *     </ThemeProvider>
 *   );
 * }
 * ```
 */

import React from 'react';
import { ThemeProvider as EmotionThemeProvider } from '@emotion/react';
import { createTheme } from './createTheme';
import type { Theme, ThemeProviderProps, ThemeConfig } from './types';

/**
 * Resolve theme from config or theme object
 */
function resolveTheme(theme: Theme | ThemeConfig): Theme {
  // If already a Theme object, return as-is
  if ('spacing' in theme && 'typography' in theme) {
    return theme as Theme;
  }
  
  // Otherwise, create theme from config
  return createTheme(theme as ThemeConfig);
}

/**
 * ThemeProvider component
 * 
 * Wraps Emotion's ThemeProvider and handles theme resolution
 */
export function ThemeProvider({ theme, children }: ThemeProviderProps): React.ReactElement {
  const resolvedTheme = React.useMemo(() => resolveTheme(theme), [theme]);
  
  return (
    <EmotionThemeProvider theme={resolvedTheme}>
      {children}
    </EmotionThemeProvider>
  );
}
