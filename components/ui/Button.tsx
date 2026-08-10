import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-open-sans font-semibold rounded-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
        {
          /* Variantes */
          "bg-primary text-white hover:bg-secondary": variant === "primary",
          "bg-navy-dark text-white hover:bg-navy-deep border border-transparent": variant === "secondary",
          "bg-transparent text-primary border border-primary hover:bg-primary/5": variant === "outline",
          "bg-transparent text-navy-dark hover:bg-black/5": variant === "ghost",
          
          /* Tamanhos */
          "text-xs px-3 py-1.5": size === "sm",
          "text-sm md:text-base px-6 py-3": size === "md",
          "text-base md:text-lg px-8 py-4": size === "lg",
        },
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
