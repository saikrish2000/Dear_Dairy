import { forwardRef, type ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "link";
type ButtonSize = "sm" | "md" | "lg" | "xl" | "icon" | "icon-sm";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:from-purple-700 hover:to-purple-900",
  secondary:
    "bg-gradient-to-r from-purple-600 to-purple-800 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover:from-purple-700 hover:to-purple-900",
  outline:
    "bg-white/[0.04] backdrop-blur-2xl border border-white/[0.06] text-gray-300 hover:bg-white/[0.08] hover:text-white hover:border-purple-400/30",
  ghost: "text-gray-400 hover:text-purple-300 hover:bg-purple-500/10",
  link: "text-purple-400 hover:text-purple-300 underline-offset-4 hover:underline",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-[12px]",
  md: "px-5 py-2.5 text-sm rounded-[14px]",
  lg: "px-6 py-3 text-base rounded-[16px]",
  xl: "px-8 py-4 text-lg rounded-[20px]",
  icon: "w-10 h-10 p-0 rounded-[12px]",
  "icon-sm": "w-8 h-8 p-0 rounded-[10px]",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const variantStyle = VARIANT_STYLES[variant] || VARIANT_STYLES.primary;
    const sizeStyle = SIZE_STYLES[size] || SIZE_STYLES.md;

    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 ${variantStyle} ${sizeStyle} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
