# Fluent UI Integration Guide

## Overview

This project uses **Fluent UI React v9** for consistent Microsoft design patterns while maintaining the military-themed aesthetic.

## Architecture

```
src/lib/fluent/
├── theme.ts      # Custom military-themed Fluent themes
├── tokens.ts     # Tailwind to Fluent token mapping
├── provider.tsx  # FluentThemeProvider component
└── index.ts      # Barrel exports
```

## Usage

### 1. Import Fluent Components

```tsx
import { Button, Card, Text } from '@fluentui/react-components';
```

### 2. Use Wrapped Components (Recommended)

```tsx
import { FluentButton, ThemeToggle } from '@/components/ui';

// Military-themed button variants
<FluentButton variant="primary">Apply Now</FluentButton>
<FluentButton variant="outline">Learn More</FluentButton>

// Theme toggle
<ThemeToggle />
```

### 3. Access Theme State

```tsx
import { useAppStore } from '@/lib/store';

const theme = useAppStore((state) => state.theme);
const setTheme = useAppStore((state) => state.setTheme);
```

## Theme System

### Available Themes

| Theme | Description |
|-------|-------------|
| `light` | Light military green theme |
| `dark` | Dark military theme |
| `system` | Follows OS preference |

### Color Tokens

Fluent UI tokens are mapped to military colors:

```css
--colorBrandBackground: #5fb583 (military green)
--colorNeutralBackground2: #f5f5f0 (light beige)
--colorStatusSuccessForeground1: #166534
```

## Customization

### Creating Custom Components

```tsx
import { useId, Label, Input } from '@fluentui/react-components';

export const MilitaryInput: React.FC<Props> = ({ label, ...props }) => {
  const inputId = useId('input');
  
  return (
    <div>
      <Label htmlFor={inputId}>{label}</Label>
      <Input id={inputId} {...props} />
    </div>
  );
};
```

### Extending the Theme

Edit `src/lib/fluent/theme.ts`:

```ts
export const customTheme: Theme = {
  ...militaryLightTheme,
  colorBrandBackground: '#custom-color',
};
```

## Migration Strategy

1. **Phase 1**: Add Fluent UI provider (✅ Done)
2. **Phase 2**: Replace custom buttons with FluentButton
3. **Phase 3**: Migrate cards, inputs, and dialogs
4. **Phase 4**: Use Fluent icons exclusively

## Resources

- [Fluent UI React v9 Docs](https://react.fluentui.dev/)
- [Theme Designer](https://react.fluentui.dev/?path=/docs/theme-theme-designer--page)
- [Component Gallery](https://react.fluentui.dev/?path=/docs/components-button-button--default)
