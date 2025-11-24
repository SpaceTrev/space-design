/**
 * Global Styles Component
 * 
 * Injects global CSS reset and base styles
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { ThemeProvider, GlobalStyles } from '@spacetrev/design-system/theme';
 * 
 * function App() {
 *   return (
 *     <ThemeProvider theme={{ palette: 'artisan' }}>
 *       <GlobalStyles />
 *       <YourApp />
 *     </ThemeProvider>
 *   );
 * }
 * ```
 */

import React from 'react';
import { Global, css } from '@emotion/react';
import { useTheme } from './useTheme';

/**
 * GlobalStyles component
 * 
 * Applies CSS reset and theme-aware base styles
 */
export function GlobalStyles(): React.ReactElement {
  const theme = useTheme();
  
  return (
    <Global
      styles={css`
        /* CSS Reset (minimal, modern) */
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        
        /* Base typography */
        html {
          font-size: 16px;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        
        body {
          font-family: ${theme.typography.fontSize.base}px;
          line-height: 1.5;
          color: ${theme.palette.neutral[900]};
          background-color: ${theme.palette.neutral[50]};
        }
        
        /* Remove default button styles */
        button {
          font-family: inherit;
          font-size: inherit;
          line-height: inherit;
          cursor: pointer;
        }
        
        /* Remove default link underline */
        a {
          color: inherit;
          text-decoration: none;
        }
        
        /* Improve image defaults */
        img, picture, video, canvas, svg {
          display: block;
          max-width: 100%;
        }
        
        /* Remove list styles */
        ol, ul {
          list-style: none;
        }
        
        /* Improve input defaults */
        input, button, textarea, select {
          font: inherit;
        }
        
        /* Improve table defaults */
        table {
          border-collapse: collapse;
          width: 100%;
        }
        
        /* Accessibility: respect reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}
    />
  );
}
