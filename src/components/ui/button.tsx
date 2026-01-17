import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-cyan disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-brand-orange text-white hover:opacity-90 shadow-sm":
              variant === "primary",
            "bg-brand-cyan text-black hover:opacity-90 shadow-sm":
              variant === "secondary",
            "border border-white/20 text-white hover:bg-white/10":
              variant === "outline",
            "text-white hover:bg-white/10": variant === "ghost",
            "h-9 px-4 py-2 text-sm": size === "sm",
            "h-11 px-8 py-2 text-base": size === "md",
            "h-14 px-8 text-lg": size === "lg",
          },
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
