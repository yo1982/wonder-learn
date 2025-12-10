import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg border-b-4";
  
  const variants = {
    primary: "bg-blue-400 hover:bg-blue-500 text-white border-blue-600",
    secondary: "bg-purple-400 hover:bg-purple-500 text-white border-purple-600",
    accent: "bg-pink-400 hover:bg-pink-500 text-white border-pink-600",
    success: "bg-green-400 hover:bg-green-500 text-white border-green-600",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-xl",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {icon && <span className="text-current">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;