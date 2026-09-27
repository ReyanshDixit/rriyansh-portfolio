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
        "inline-flex rounded-xl border border-[#451111] bg-[#451111] text-sm font-bold leading-none shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#99C2FF] hover:bg-[#99C2FF] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="flex min-h-11 items-center justify-center px-6 py-3 text-center text-white">
        {children}
      </span>
    </button>
  );
}
