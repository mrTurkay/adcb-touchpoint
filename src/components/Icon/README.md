# Icon Component

A Next.js-friendly icon component that works with server components and provides automatic TypeScript autocomplete for all icons.

## Usage

```tsx
import Icon from '@/components/Icon'

// Basic usage
<Icon name="arrow" />

// With custom props
<Icon name="arrow" width={11} height={11} color="red" className="my-icon" />
```

## Adding New Icons

**Fully Automatic Process!**

1. Create a new `.tsx` file in the `icons/` folder with your icon component
2. Run `npm run generate-icons` (or `yarn generate-icons`)

That's it! The icon will automatically be available with full TypeScript autocomplete.

### Step 1: Create the icon component

Example icon component (`icons/example.tsx`):

```tsx
import React from 'react';

interface IconProps {
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export default function ExampleIcon({
  width = 24,
  height = 24,
  color = 'currentColor',
  className = '',
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      className={className}
      style={{ color }}
    >
      {/* Your SVG paths here */}
    </svg>
  );
}
```

### Step 2: Generate exports automatically

```bash
npm run generate-icons
```

This will automatically update `icons/index.ts` with all your icons.

## Available Icons

- `arrow` - Arrow icon
- `close` - Close/X icon
- `check` - Checkmark icon
- `heart` - Heart icon

## How it Works

The system uses:

- Dynamic imports with TypeScript's `import * as icons` syntax
- Automatic export generation via the `generate-icons` script
- Full TypeScript autocomplete for all available icons
- Server component compatibility with Next.js
