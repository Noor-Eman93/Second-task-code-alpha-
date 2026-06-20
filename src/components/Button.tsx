import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "icon";
  children: ReactNode;
  activeClass?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = "primary", 
  children, 
  className = "", 
  activeClass = "",
  ...props 
}) => {
  return (
    <button 
      className={`btn btn-${variant} ${activeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
