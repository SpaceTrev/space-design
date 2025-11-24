/**
 * Theme Factory Function
 * 
 * Creates a complete theme object from config or preset name
 * 
 * @version 0.1.0
 * @example
 * ```tsx
 * import { createTheme } from '@spacetrev/design-system/theme';
 * 
 * // Preset theme
 * const artisanTheme = createTheme({ palette: 'artisan' });
 * 
 * // Custom theme
 * const customTheme = createTheme({ 
 *   palette: createCustomPalette({ ... }),
 *   name: 'My Brand'
 * });
 * ```
 */

import { presetPalettes, type ColorPalette } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { fontSize, fontWeight } from '../tokens/typography';
import { shadows } from '../tokens/shadows';
import { radius } from '../tokens/radius';
import { duration, easing } from '../tokens/motion';
import { breakpoints } from '../tokens/breakpoints';
import { zIndex } from '../tokens/zIndex';
import type { Theme, ThemeConfig } from './types';

/**
 * Create a complete theme from configuration
 * 
 * @param config - Theme configuration with palette (preset name or custom ColorPalette)
 * @returns Complete Theme object with all tokens
 */
export function createTheme(config: ThemeConfig): Theme {
  // Resolve palette from preset name or use custom palette
  const palette: ColorPalette = typeof config.palette === 'string'
    ? presetPalettes[config.palette]
    : config.palette;
  
  // Determine theme name and preset
  const isPreset = typeof config.palette === 'string';
  const preset = isPreset ? (config.palette as 'artisan' | 'modern' | 'classic') : undefined;
  const themeName = config.name || (isPreset ? (config.palette as string) : palette.name);
  
  return {
    palette,
    spacing,
    typography: {
      fontSize,
      fontWeight,
    },
    shadows,
    radius,
    motion: {
      duration,
      easing,
    },
    breakpoints,
    zIndex,
    meta: {
      name: themeName,
      preset,
    },
  };
}

/**
 * Quick theme creation from preset name
 * 
 * @param presetName - 'artisan', 'modern', or 'classic'
 * @returns Complete Theme object
 */
export function createPresetTheme(presetName: 'artisan' | 'modern' | 'classic'): Theme {
  return createTheme({ palette: presetName });
}

/**
 * Default themes (exported for convenience)
 */
export const artisanTheme = createPresetTheme('artisan');
export const modernTheme = createPresetTheme('modern');
export const classicTheme = createPresetTheme('classic');

/**
 * Default theme (Artisan)
 */
export const defaultTheme = artisanTheme;
