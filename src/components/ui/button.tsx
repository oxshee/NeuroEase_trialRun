interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  variant?: 'default' | 'ghost' | 'outline' | 'secondary';
  size?: 'default' | 'icon' | 'sm';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  className = '',
  variant = 'default',
  size = 'default',
  ...props
  
}) => {
  
  const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
    default: 'bg-blue-500 text-white hover:bg-blue-600',
    ghost: 'bg-transparent hover:bg-gray-200 text-black',
    outline: 'border border-gray-400 bg-white text-black',
    secondary: 'bg-gray-500 text-white hover:bg-gray-600',
  };
  
    

  const sizeClasses: Record<NonNullable<ButtonProps['size']>, string> = {
    default: 'px-4 py-2',
    icon: 'p-2',
    sm: 'px-2 py-1 text-sm',
  };

  return (
  <button
    onClick={onClick}
    disabled={props.disabled}
    className={`rounded ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    {...props}
  >
    {children}
  </button>
);
};