import React from 'react';

// Dynamic icon imports - these will be resolved at build time
import * as icons from './icons';

interface IconProps {
  name: keyof typeof icons;
  width?: number;
  height?: number;
  color?: string;
  className?: string;
}

export default function Icon({
  name,
  width = 24,
  height = 24,
  color,
  className = '',
}: IconProps) {
  const IconComponent = icons[name];

  if (!IconComponent) {
    console.warn(`Icon "${name}" not found`);
    return null;
  }

  return (
    <IconComponent
      width={width}
      height={height}
      color={color}
      className={className}
    />
  );
}
