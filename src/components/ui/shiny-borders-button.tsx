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
        "group relative inline-flex rounded-2xl p-[2px] text-sm font-bold leading-none transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        "bg-[radial-gradient(circle_90px_at_85%_-25%,#ffffff,#451111)]",
        className,
      )}
    >
      <span className="absolute right-0 top-0 -z-10 h-3/5 w-2/3 rounded-[120px] shadow-[0_0_20px_#99C2FF80] transition-all duration-300 group-hover:shadow-[0_0_40px_#99C2FF]" />
      <span className="absolute bottom-0 left-0 h-1/2 w-[50px] rounded-[17px] bg-[radial-gradient(circle_60px_at_0%_100%,#99C2FF,#E6ACAC80,transparent)] shadow-[-2px_9px_35px_#99C2FF80] transition-all duration-300 group-hover:w-[88px]" />
      <span className="relative z-10 flex min-h-11 items-center justify-center rounded-[14px] bg-[radial-gradient(circle_80px_at_80%_-50%,#8B3B3B,#451111)] px-6 py-3 text-center text-white transition-transform duration-300 group-hover:scale-[1.04]">
        {children}
      </span>
    </button>
  );
}
