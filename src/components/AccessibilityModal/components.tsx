'use client';

import { cn } from '@/lib/utils';

// ============================================
// Shared Styles
// ============================================

/** Gradient border style for selected state */
export const gradientBorderStyle = {
  background:
    'linear-gradient(white, white) padding-box, linear-gradient(90deg, #680C61 12.44%, #D10057 51%, #DF0041 66.77%, #FF5B51 96.32%) border-box',
  border: '2px solid transparent',
};

// ============================================
// Option Button Component
// ============================================

interface OptionButtonProps {
  isSelected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  className?: string;
}

export function OptionButton({
  isSelected,
  onClick,
  icon,
  label,
  className,
}: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'relative p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 transition-colors',
        isSelected ? 'border-transparent' : 'border-gray-200',
        className
      )}
      style={isSelected ? gradientBorderStyle : undefined}
    >
      {icon}
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </button>
  );
}

// ============================================
// Text Size Button Component
// ============================================

interface TextSizeButtonProps {
  size: 'default' | 'big' | 'more-big';
  isSelected: boolean;
  onClick: () => void;
  hasBorderRight?: boolean;
}

export function TextSizeButton({
  size,
  isSelected,
  onClick,
  hasBorderRight = false,
}: TextSizeButtonProps) {
  const sizeConfig = {
    default: { textClass: 'text-lg', label: 'Default', showUnderline: true },
    big: { textClass: 'text-2xl', label: 'Big', showUnderline: false },
    'more-big': {
      textClass: 'text-3xl',
      label: 'More Big',
      showUnderline: false,
    },
  };

  const config = sizeConfig[size];

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex-1 p-6 flex flex-col items-center justify-center gap-2 bg-white hover:bg-gray-50 transition-colors',
        hasBorderRight && 'border-r-2 border-gray-200',
        isSelected && 'relative z-10 !border-transparent rounded-xl'
      )}
      style={isSelected ? gradientBorderStyle : undefined}
    >
      <div className="flex flex-col items-center">
        <span className={cn('font-medium text-gray-700', config.textClass)}>
          A
        </span>
        {config.showUnderline && (
          <span className="w-4 h-0.5 bg-gray-700 mt-0.5" />
        )}
      </div>
      <span className="text-sm font-medium text-gray-700">{config.label}</span>
    </button>
  );
}

// ============================================
// Color Mode Button Component
// ============================================

interface ColorModeButtonProps {
  mode: 'default' | 'black-white';
  isSelected: boolean;
  onClick: () => void;
}

export function ColorModeButton({
  mode,
  isSelected,
  onClick,
}: ColorModeButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'p-6 flex flex-col items-center justify-center gap-2 rounded-xl border-2 bg-white hover:bg-gray-50 transition-colors',
        isSelected ? 'border-transparent' : 'border-gray-200'
      )}
      style={isSelected ? gradientBorderStyle : undefined}
    >
      {mode === 'default' ? (
        <div className="flex flex-col items-center gap-0.5">
          <span className="w-3 h-3 rounded-full bg-[#680c61]" />
          <div className="flex gap-0.5">
            <span className="w-3 h-3 rounded-full bg-[#D10057]" />
            <span className="w-3 h-3 rounded-full bg-gray-400" />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-gray-900" />
          <span className="w-3 h-3 rounded-full bg-gray-400" />
        </div>
      )}
      <span className="text-sm font-medium text-gray-700">
        {mode === 'default' ? 'Default' : 'Black & White'}
      </span>
    </button>
  );
}

// ============================================
// Player Button Component
// ============================================

interface PlayerButtonProps {
  onClick?: () => void;
  icon: React.ReactNode;
  label: string;
  hasBorderLeft?: boolean;
  hasBorderRight?: boolean;
  className?: string;
}

export function PlayerButton({
  onClick,
  icon,
  label,
  hasBorderLeft = false,
  hasBorderRight = false,
  className,
}: PlayerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'p-3 hover:bg-gray-100 transition-colors',
        hasBorderLeft && 'border-l border-gray-200',
        hasBorderRight && 'border-r border-gray-200',
        className
      )}
      aria-label={label}
    >
      {icon}
    </button>
  );
}
