# Utils

## `cn()` - Class Names Utility

A utility function that combines Tailwind CSS classes efficiently, handling conflicts and conditional classes.

### Installation

This utility requires:

- `clsx` - For conditional class logic
- `tailwind-merge` - For intelligent Tailwind class merging

### Usage

```tsx
import { cn } from '@/lib/utils';

// Basic usage
<div className={cn('bg-red-500', 'text-white')}>
  {/* Results in: "bg-red-500 text-white" */}
</div>

// Conditional classes
<div className={cn('bg-red-500', isActive && 'bg-blue-500')}>
  {/* Results in: "bg-blue-500" when isActive is true, "bg-red-500" when false */}
</div>

// Multiple conditions and arrays
<div className={cn(
  'base-classes',
  condition1 && 'class1',
  condition2 && ['class2', 'class3'],
  condition3 ? 'class4' : 'class5'
)}>
</div>

// With existing className prop (common in components)
function MyComponent({ className, variant = 'default' }) {
  return (
    <div className={cn(
      'base-styles', // always applied
      {
        'bg-blue-500': variant === 'primary',
        'bg-gray-500': variant === 'secondary',
      },
      className // user overrides
    )}>
      Content
    </div>
  );
}
```

### Benefits

- **Conflict Resolution**: Automatically merges conflicting Tailwind classes (e.g., `px-2 px-4` becomes `px-4`)
- **Conditional Logic**: Easy to apply classes based on conditions
- **Type Safe**: Full TypeScript support
- **Performance**: Optimized for React re-renders
