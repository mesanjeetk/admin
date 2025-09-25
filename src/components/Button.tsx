import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'error' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'left',
  className,
  ...props
}) => {
  const variantClasses = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700 shadow-retro-sm',
    secondary: 'bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700 shadow-retro-sm',
    accent: 'bg-accent-500 text-white hover:bg-accent-600 active:bg-accent-700 shadow-retro-sm',
    success: 'bg-success-500 text-white hover:bg-success-600 active:bg-success-700 shadow-retro-sm',
    error: 'bg-error-500 text-white hover:bg-error-600 active:bg-error-700 shadow-retro-sm',
    outline: 'bg-white text-gray-800 hover:bg-neutral-100 active:bg-neutral-200 shadow-retro-sm',
  };

  const sizeClasses = {
    sm: 'text-sm px-3 py-1',
    md: 'text-base px-4 py-2',
    lg: 'text-lg px-5 py-2.5',
  };

  const baseClasses = 'inline-flex items-center justify-center font-medium border-3 border-black rounded-md transition-all transform active:translate-y-0.5 active:shadow-none focus:outline-none';
  
  return (
    <button
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className || ''}
      `}
      {...props}
    >
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      <span className="font-retro">{children}</span>
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </button>
  );
};

export default Button;