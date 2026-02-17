import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "rounded-full px-8 py-4 font-bold text-sm uppercase tracking-wider transition-all duration-300 ease-out flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-borges-accent text-borges-bg hover:bg-transparent hover:text-borges-accent hover:border-borges-accent border border-transparent",
    outline: "bg-transparent border border-borges-accent text-borges-accent hover:bg-borges-accent hover:text-borges-bg",
    ghost: "bg-transparent text-borges-text hover:text-borges-secondary p-0"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;