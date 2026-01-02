import React from 'react';

type ButtonProps = {
  onClick?: () => void;
  children: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  variant?:
    | 'primary'
    | 'secondary'
    | 'outline'
    | 'ghost'
    | 'link'
    | 'gradient'
    | 'gradientOutline'
    | 'white';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  block?: boolean;
  type?: 'button' | 'submit' | 'reset';
};

export default ButtonProps;
