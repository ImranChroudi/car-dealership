import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors",
  {
    variants: {
      variant: {
        gold: "border-gold/40 bg-gold/10 text-gold",
        silver: "border-white/15 bg-white/5 text-silver",
        red: "border-accent/40 bg-accent/10 text-red-400",
        dark: "border-white/10 bg-primary text-white/70",
        solid: "border-transparent bg-gold text-primary",
      },
    },
    defaultVariants: {
      variant: "gold",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
