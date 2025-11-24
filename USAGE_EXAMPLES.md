# Space Design System - Usage Examples

## Installation

```bash
pnpm add @spacetrev/design-system
# or
npm install @spacetrev/design-system
# or
yarn add @spacetrev/design-system
```

## Quick Start

### 1. Basic Setup with Preset Theme

```tsx
import { ThemeProvider, GlobalStyles } from '@spacetrev/design-system/theme';

function App() {
  return (
    <ThemeProvider theme={{ palette: 'artisan' }}>
      <GlobalStyles />
      <YourApp />
    </ThemeProvider>
  );
}
```

### 2. Using Theme in Components

```tsx
import { useTheme } from '@spacetrev/design-system/theme';
import styled from '@emotion/styled';

function MyCard() {
  const theme = useTheme();
  
  return (
    <Card>
      <h2 style={{ color: theme.palette.primary[600] }}>
        Themed Card
      </h2>
      <p style={{ color: theme.palette.neutral[700] }}>
        Using Space Design System tokens
      </p>
    </Card>
  );
}

const Card = styled.div`
  background: ${p => p.theme.palette.neutral[50]};
  border: 1px solid ${p => p.theme.palette.neutral[200]};
  border-radius: ${p => p.theme.radius.lg}px;
  padding: ${p => p.theme.spacing.lg}px;
  box-shadow: ${p => p.theme.shadows.md};
  transition: all ${p => p.theme.motion.duration.base}ms ${p => p.theme.motion.easing.easeOut};
  
  &:hover {
    box-shadow: ${p => p.theme.shadows.lg};
    transform: translateY(-2px);
  }
`;
```

### 3. Using Design Tokens Directly

```tsx
import { 
  spacing, 
  fontSize, 
  fontWeight, 
  radius,
  shadows,
  breakpoints,
  mediaQuery
} from '@spacetrev/design-system/tokens';
import styled from '@emotion/styled';

const Button = styled.button`
  padding: ${spacing.sm}px ${spacing.base}px;
  font-size: ${fontSize.base}px;
  font-weight: ${fontWeight.semibold};
  border-radius: ${radius.md}px;
  box-shadow: ${shadows.sm};
  background: ${p => p.theme.palette.primary[500]};
  color: white;
  border: none;
  cursor: pointer;
  
  &:hover {
    background: ${p => p.theme.palette.primary[600]};
    box-shadow: ${shadows.md};
  }
  
  ${mediaQuery.md} {
    padding: ${spacing.md}px ${spacing.lg}px;
    font-size: ${fontSize.lg}px;
  }
`;
```

### 4. Custom Palette with LAB Interpolation

```tsx
import { 
  ThemeProvider, 
  createTheme, 
  createCustomPalette 
} from '@spacetrev/design-system/theme';

const myBrandPalette = createCustomPalette({
  primary: '#FF6B6B',    // Coral red
  secondary: '#4ECDC4',  // Turquoise
  accent: '#FFE66D',     // Yellow
  neutral: '#95A5A6',    // Cool gray (optional)
});

const customTheme = createTheme({ 
  palette: myBrandPalette,
  name: 'My Brand Theme'
});

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      <GlobalStyles />
      <YourApp />
    </ThemeProvider>
  );
}
```

### 5. Switch Between Preset Themes

```tsx
import { useState } from 'react';
import { ThemeProvider } from '@spacetrev/design-system/theme';

function App() {
  const [palette, setPalette] = useState<'artisan' | 'modern' | 'classic'>('artisan');
  
  return (
    <ThemeProvider theme={{ palette }}>
      <GlobalStyles />
      
      <select value={palette} onChange={e => setPalette(e.target.value)}>
        <option value="artisan">Artisan (Warm & Earthy)</option>
        <option value="modern">Modern (Cool & Contemporary)</option>
        <option value="classic">Classic (Steakhouse)</option>
      </select>
      
      <YourApp />
    </ThemeProvider>
  );
}
```

### 6. Responsive Design with Breakpoints

```tsx
import { mediaQuery, breakpoints } from '@spacetrev/design-system/tokens';
import styled from '@emotion/styled';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${p => p.theme.spacing.base}px;
  
  ${mediaQuery.md} {
    grid-template-columns: repeat(2, 1fr);
    gap: ${p => p.theme.spacing.lg}px;
  }
  
  ${mediaQuery.lg} {
    grid-template-columns: repeat(3, 1fr);
    gap: ${p => p.theme.spacing.xl}px;
  }
`;
```

### 7. Motion & Animations

```tsx
import { duration, easing, transition } from '@spacetrev/design-system/tokens';
import styled from '@emotion/styled';

const AnimatedCard = styled.div`
  ${transition('transform, box-shadow', duration.base, easing.easeOut)}
  
  &:hover {
    transform: scale(1.02);
  }
  
  &:active {
    transform: scale(0.98);
  }
`;

const ModalBackdrop = styled.div`
  transition: opacity ${duration.slow}ms ${easing.easeOut};
  opacity: ${p => p.isOpen ? 1 : 0};
`;
```

### 8. Accessibility Helpers

```tsx
import { 
  createCustomPalette,
  meetsWCAGAA,
  getReadableTextColor 
} from '@spacetrev/design-system/theme';

// Check contrast ratios
const textColor = '#333333';
const bgColor = '#FFFFFF';
const isAccessible = meetsWCAGAA(textColor, bgColor); // true

// Auto-generate readable text color
const backgroundColor = '#D4744A'; // Artisan primary
const textOnPrimary = getReadableTextColor(backgroundColor); // '#FFFFFF'
```

## Available Presets

### Artisan (Default)
- **Primary**: Terracotta (#D4744A)
- **Secondary**: Sage (#8B9D83)
- **Accent**: Amber (#E6A855)
- **Use Case**: Boutique shops, artisanal products, warm/earthy brands

### Modern
- **Primary**: Slate (#475569)
- **Secondary**: Teal (#0D9488)
- **Accent**: Blush (#F43F5E)
- **Use Case**: Tech products, contemporary brands, cool/minimal aesthetic

### Classic
- **Primary**: Burgundy (#7C2D38)
- **Secondary**: Forest (#2D5016)
- **Accent**: Tan (#C19A6B)
- **Use Case**: Steakhouses, traditional businesses, sophisticated/elegant brands

## Design Tokens Reference

### Colors
- Full 50-950 scales for all palette colors
- Semantic colors (success, warning, error, info)
- WCAG AA compliant combinations

### Spacing
- 4px base scale: `xs=4, sm=8, md=12, base=16, lg=20, xl=24, 2xl=32, 3xl=48, 4xl=64, 5xl=80, 6xl=96`
- Semantic aliases: `buttonPadding`, `cardPadding`, `formFieldGap`, etc.

### Typography
- Font sizes: `xs=12, sm=14, base=16, lg=18, xl=20, 2xl=24, 3xl=30, 4xl=36, 5xl=48, 6xl=60`
- Font weights: `light=300, normal=400, medium=500, semibold=600, bold=700, extrabold=800, black=900`
- Semantic typography presets: `displayLarge`, `headingMedium`, `body`, `button`, etc.

### Shadows
- Elevation levels: `none, sm, md, lg, xl, 2xl, inner`
- Semantic shadows: `button`, `card`, `dropdown`, `modal`, `tooltip`

### Border Radius
- Scale: `none=0, sm=4, md=8, lg=12, xl=16, 2xl=20, 3xl=24, full=9999`
- Semantic aliases: `button`, `input`, `card`, `modal`, `badge`

### Motion
- Durations: `instant=100, fast=150, base=200, slow=300, slower=500` (ms)
- Easing functions: `easeIn`, `easeOut`, `easeInOut`, `spring`, `linear`
- Respects `prefers-reduced-motion`

### Breakpoints
- Values: `sm=640, md=768, lg=1024, xl=1280, 2xl=1536` (px)
- Media query helpers: `mediaQuery.md`, `mediaQueryMax.md`, `mediaQueryBetween('md', 'lg')`

### Z-Index
- Stacking layers: `dropdown=1000, sticky=1020, fixed=1030, overlay=1040, modal=1050, popover=1060, tooltip=1070, toast=1080`

## TypeScript Support

Full TypeScript support with autocomplete for all tokens and theme properties:

```tsx
import type { Theme, ColorPalette, FontSize } from '@spacetrev/design-system';

const theme: Theme = createTheme({ palette: 'artisan' });
const customPalette: ColorPalette = createCustomPalette({ ... });
const size: keyof FontSize = '2xl'; // Autocomplete: xs, sm, base, lg, xl, 2xl, 3xl, 4xl, 5xl, 6xl
```

## Next Steps

1. **Add Components**: Integrate primitive components (Button, Input, Card, etc.)
2. **Storybook**: Explore design system in interactive component gallery
3. **Custom Themes**: Create brand-specific themes with `createCustomPalette()`
4. **Responsive Design**: Use breakpoint tokens for mobile-first layouts

---

**Package**: `@spacetrev/design-system` v0.1.0  
**License**: MIT  
**Build**: ESM + CJS dual output with TypeScript declarations  
**Tree-shakeable**: ✅ Only import what you need
