import { cn } from '@/lib/utils';
import ButtonProps from './button.type';
import Loader from '@/components/Loader';

const baseStyles = cn(
  'cursor-pointer inline-flex items-center justify-center font-medium transition-all duration-200',
  'disabled:opacity-50 disabled:cursor-not-allowed',
  'focus:outline-none focus:ring-2 focus:ring-offset-2'
);

const variants = {
  primary:
    'bg-primary text-white hover:bg-primary focus:ring-primary active:bg-primary',
  secondary:
    'bg-secondary text-white hover:bg-gray-700 focus:ring-gray-500 active:bg-gray-800',
  outline:
    'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-primary active:bg-gray-100',
  ghost:
    'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500 active:bg-gray-200',
  gradient:
    'bg_gradient text-white focus:ring-primary/50 active:opacity-90 hover:opacity-90',
  gradientOutline: cn(
    'border_gradient',
    'text_gradient',
    'focus:ring-primary/50',
    'disabled:opacity-100'
  ),
  white:
    'bg-white text-[#273239] hover:bg-white/90 focus:ring-white/50 active:bg-white/80 border-2 border-white',
  link: 'bg-transparent text-primary hover:text-primary hover:underline focus:ring-primary active:text-primary',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm rounded-full gap-1.5',
  md: 'px-4 py-2 text-base rounded-full gap-2',
  lg: 'px-6 py-3 text-lg rounded-full gap-3',
};

export default function Button({
  children,
  onClick,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'lg',
  className = '',
  block = false,
  type = 'button',
  ...props
}: ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        block && 'w-full',
        className
      )}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...props}
    >
      {loading && <Loader />}
      {!loading && children}
    </button>
  );
}
