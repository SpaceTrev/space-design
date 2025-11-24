/**
 * Color Tokens for Space Design System
 * 
 * Three professional preset palettes optimized for different aesthetics:
 * - Artisan: Warm, earthy palette (terracotta, sage, amber, cream-to-charcoal)
 * - Modern: Cool, contemporary palette (slate, teal, blush, cool-gray)
 * - Classic: Traditional premium palette (burgundy, forest, tan, warm-beige)
 * 
 * Each palette includes:
 * - Primary, secondary, and accent color scales (50-950)
 * - Neutral scale for backgrounds and text
 * - Semantic colors (success, warning, error, info) with variants
 * 
 * @version 0.1.0
 */

export type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

export type SemanticColor = {
  bg: string;
  border: string;
  text: string;
};

export type SemanticColors = {
  success: SemanticColor;
  warning: SemanticColor;
  error: SemanticColor;
  info: SemanticColor;
};

export type ColorPalette = {
  name: string;
  primary: ColorScale;
  secondary: ColorScale;
  accent: ColorScale;
  neutral: ColorScale;
  semantic: SemanticColors;
};

/**
 * Artisan Palette
 * Warm, earthy aesthetic for artisanal and boutique feel
 * 
 * @example
 * ```tsx
 * <ThemeProvider theme="artisan">
 *   <Button color="primary">Artisan Button</Button>
 * </ThemeProvider>
 * ```
 * 
 * @accessibility Primary and neutral colors meet WCAG AA standards for text contrast
 */
export const artisanPalette: ColorPalette = {
  name: 'Artisan',
  primary: {
    50: '#FDF4F1',
    100: '#FBDDD0',
    200: '#F9BBA2',
    300: '#F69973',
    400: '#E58C5C',
    500: '#D4744A', // Base terracotta
    600: '#B25A35',
    700: '#8F4326',
    800: '#6D2F1C',
    900: '#5C2817',
    950: '#3D1A0F',
  },
  secondary: {
    50: '#F4F6F3',
    100: '#E6EBE3',
    200: '#CDD7C7',
    300: '#B4C3AB',
    400: '#9BAF8F',
    500: '#8B9D83', // Base sage
    600: '#6F7E68',
    700: '#5A6453',
    800: '#454B3F',
    900: '#30332B',
    950: '#1F211C',
  },
  accent: {
    50: '#FEF8ED',
    100: '#FCEFD4',
    200: '#F9DFA9',
    300: '#F5CE7E',
    400: '#F0BD5D',
    500: '#E6A855', // Base amber
    600: '#C48638',
    700: '#9D6A2D',
    800: '#775022',
    900: '#513717',
    950: '#36240F',
  },
  neutral: {
    50: '#FAF8F5', // Cream
    100: '#F2E9DF',
    200: '#E5D3C0',
    300: '#D4B89A',
    400: '#B89670',
    500: '#9A7A54',
    600: '#7A5E3F',
    700: '#5E4A32',
    800: '#453727',
    900: '#2D2A32', // Charcoal
    950: '#1C191D',
  },
  semantic: {
    success: {
      bg: '#ECFDF5',
      border: '#10B981',
      text: '#065F46',
    },
    warning: {
      bg: '#FFFBEB',
      border: '#F59E0B',
      text: '#92400E',
    },
    error: {
      bg: '#FEF2F2',
      border: '#EF4444',
      text: '#991B1B',
    },
    info: {
      bg: '#EFF6FF',
      border: '#3B82F6',
      text: '#1E40AF',
    },
  },
} as const;

/**
 * Modern Palette
 * Cool, contemporary aesthetic for modern boutique and tech products
 * 
 * @example
 * ```tsx
 * <ThemeProvider theme="modern">
 *   <Button color="primary">Modern Button</Button>
 * </ThemeProvider>
 * ```
 * 
 * @accessibility All colors meet WCAG AA standards for text contrast
 */
export const modernPalette: ColorPalette = {
  name: 'Modern',
  primary: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#475569', // Base slate
    600: '#334155',
    700: '#1E293B',
    800: '#0F172A',
    900: '#020617',
    950: '#010409',
  },
  secondary: {
    50: '#F0FDFA',
    100: '#CCFBF1',
    200: '#99F6E4',
    300: '#5EEAD4',
    400: '#2DD4BF',
    500: '#0D9488', // Base teal
    600: '#0F766E',
    700: '#115E59',
    800: '#134E4A',
    900: '#0F3B3A',
    950: '#052523',
  },
  accent: {
    50: '#FFF1F2',
    100: '#FFE4E6',
    200: '#FECDD3',
    300: '#FDA4AF',
    400: '#FB7185',
    500: '#F43F5E', // Base blush/rose
    600: '#E11D48',
    700: '#BE123C',
    800: '#9F1239',
    900: '#881337',
    950: '#4C0519',
  },
  neutral: {
    50: '#FAFAFA', // Cool white
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717', // Cool black
    950: '#0A0A0A',
  },
  semantic: {
    success: {
      bg: '#F0FDF4',
      border: '#22C55E',
      text: '#166534',
    },
    warning: {
      bg: '#FEF3C7',
      border: '#EAB308',
      text: '#854D0E',
    },
    error: {
      bg: '#FEE2E2',
      border: '#DC2626',
      text: '#7F1D1D',
    },
    info: {
      bg: '#DBEAFE',
      border: '#2563EB',
      text: '#1E3A8A',
    },
  },
} as const;

/**
 * Classic Palette
 * Traditional premium aesthetic for steakhouse and luxury feel
 * 
 * @example
 * ```tsx
 * <ThemeProvider theme="classic">
 *   <Button color="primary">Classic Button</Button>
 * </ThemeProvider>
 * ```
 * 
 * @accessibility Primary and neutral colors meet WCAG AA standards for text contrast
 */
export const classicPalette: ColorPalette = {
  name: 'Classic',
  primary: {
    50: '#FCF3F5',
    100: '#F9E6EA',
    200: '#F3CDD5',
    300: '#E8A5B2',
    400: '#DB7A8E',
    500: '#7C2D38', // Base burgundy
    600: '#6B2630',
    700: '#5A1F28',
    800: '#481820',
    900: '#371318',
    950: '#1F0A0D',
  },
  secondary: {
    50: '#F4F6F2',
    100: '#E8EDE3',
    200: '#D1DBC7',
    300: '#B5C5A5',
    400: '#8FA374',
    500: '#2D5016', // Base forest green
    600: '#264313',
    700: '#1F3610',
    800: '#182A0D',
    900: '#111F09',
    950: '#0A1305',
  },
  accent: {
    50: '#FAF7F2',
    100: '#F5EFE5',
    200: '#EBDFCB',
    300: '#DDCBA8',
    400: '#D0B285',
    500: '#C19A6B', // Base tan leather
    600: '#A67F53',
    700: '#85643F',
    800: '#654B2E',
    900: '#44331F',
    950: '#2A1F12',
  },
  neutral: {
    50: '#FAF8F5', // Warm beige
    100: '#F5F1EC',
    200: '#EBE3D9',
    300: '#DDD1C0',
    400: '#C7B49D',
    500: '#A8927A',
    600: '#8A7562',
    700: '#6C5B4A',
    800: '#4F4236',
    900: '#0A0908', // Black
    950: '#050504',
  },
  semantic: {
    success: {
      bg: '#F0FDF4',
      border: '#16A34A',
      text: '#14532D',
    },
    warning: {
      bg: '#FEF3C7',
      border: '#CA8A04',
      text: '#713F12',
    },
    error: {
      bg: '#FEE2E2',
      border: '#B91C1C',
      text: '#7F1D1D',
    },
    info: {
      bg: '#EFF6FF',
      border: '#2563EB',
      text: '#1E3A8A',
    },
  },
} as const;

/**
 * All preset palettes
 * 
 * @version 0.1.0
 */
export const presetPalettes = {
  artisan: artisanPalette,
  modern: modernPalette,
  classic: classicPalette,
} as const;

export type PresetPaletteName = keyof typeof presetPalettes;
