/**
 * Theme System Type Definitions
 * 
 * @version 0.1.0
 */

import type { ColorPalette } from '../tokens/colors';
import type { Spacing } from '../tokens/spacing';
import type { FontSize, FontWeight } from '../tokens/typography';
import type { Shadows } from '../tokens/shadows';
import type { Radius } from '../tokens/radius';
import type { Duration, Easing } from '../tokens/motion';
import type { Breakpoints } from '../tokens/breakpoints';
import type { ZIndex } from '../tokens/zIndex';

/**
 * Complete theme object with all design tokens
 */
export interface Theme {
  /** Color palette (preset or custom) */
  palette: ColorPalette;
  
  /** Spacing scale */
  spacing: Spacing;
  
  /** Typography tokens */
  typography: {
    fontSize: FontSize;
    fontWeight: FontWeight;
  };
  
  /** Shadow tokens */
  shadows: Shadows;
  
  /** Border radius tokens */
  radius: Radius;
  
  /** Motion/animation tokens */
  motion: {
    duration: Duration;
    easing: Easing;
  };
  
  /** Responsive breakpoints */
  breakpoints: Breakpoints;
  
  /** Z-index stacking */
  zIndex: ZIndex;
  
  /** Theme metadata */
  meta: {
    name: string;
    preset?: 'artisan' | 'modern' | 'classic';
  };
}

/**
 * Theme configuration options for createTheme()
 */
export interface ThemeConfig {
  /** Preset palette name or custom palette object */
  palette: 'artisan' | 'modern' | 'classic' | ColorPalette;
  
  /** Custom theme name (optional, defaults to preset name) */
  name?: string;
  
  /** Component-specific style overrides (future feature) */
  styleOverrides?: Record<string, any>;
}

/**
 * Props for ThemeProvider component
 */
export interface ThemeProviderProps {
  /** Theme object or theme config */
  theme: Theme | ThemeConfig;
  
  /** Child components */
  children: React.ReactNode;
}
