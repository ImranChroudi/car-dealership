import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-gold text-primary hover:bg-gold-light shadow-[0_0_40px_-12px_rgba(212,175,55,0.9)] hover:shadow-[0_0_55px_-10px_rgba(212,175,55,1)]",
        outline:
          "border border-white/20 bg-transparent text-white hover:border-gold hover:text-gold",
        ghost: "text-white/80 hover:text-gold hover:bg-white/5",
        dark: "bg-secondary text-white hover:bg-primary border border-white/10",
        white: "bg-white text-primary hover:bg-silver",
      },
      size: {
        default: "h-12 px-8",
        sm: "h-10 px-5 text-xs tracking-wide",
        lg: "h-14 px-10 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size }), "uppercase tracking-[0.2em]", className)}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
