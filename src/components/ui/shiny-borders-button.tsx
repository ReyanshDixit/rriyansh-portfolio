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
        "inline-flex rounded-xl border border-[#60a5fa] bg-[#60a5fa] font-ui text-base font-semibold leading-none text-[#0f172a] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563eb] hover:bg-[#2563eb] hover:text-[#f8fafc] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2",
        className,
      )}
    >
      <span className="flex min-h-11 items-center justify-center px-5 py-3 text-center text-[16px] font-semibold leading-[1.2]">
        {children}
      </span>
    </button>
  );
}
