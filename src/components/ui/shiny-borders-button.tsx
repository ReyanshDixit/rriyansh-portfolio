import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ShinyBordersButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
};

export function ShinyBordersButton({ children, className, ...props }: ShinyBordersButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "inline-flex rounded-xl border border-accent bg-accent font-ui font-semibold text-base leading-none shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="flex min-h-[48px] items-center justify-center px-6 py-3 text-center text-accent-foreground">
        {children}
      </span>
    </button>
  );
}
