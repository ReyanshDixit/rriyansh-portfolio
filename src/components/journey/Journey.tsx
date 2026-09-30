import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Compass } from "lucide-react";
import { journeySteps } from "@/lib/journey";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const statusStyles = {
  active: { ring: "ring-accent/30", dot: "bg-accent", label: "text-accent", border: "border-accent/30" },
  next: { ring: "ring-accent/20", dot: "bg-accent/60", label: "text-accent/80", border: "border-accent/20" },
  future: { ring: "ring-accent/10", dot: "bg-accent/40", label: "text-accent/60", border: "border-accent/10" },
  exploring: { ring: "ring-accent/15", dot: "bg-accent/50", label: "text-accent/70", border: "border-accent/15" },
};

export function Journey() {
  return (
    <SectionWrapper id="journey" className="bg-bg-elevated/30">
      <SectionHeading
        label="Journey"
        title="Where I am today. Where I’m headed next."
        subtitle="A clear view of what I’m building now and the skills I’m deliberately growing next."
      />

      <div className="mt-16 relative">
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-line to-transparent md:-translate-x-1/2" />

        <div className="space-y-8">
          {journeySteps.map((step, i) => {
            const style = statusStyles[step.status];
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "relative pl-16 md:pl-0",
                  isLeft ? "md:pr-[52%]" : "md:pl-[52%]"
                )}
              >
                <div
                  className={cn(
                    "absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full ring-4 -translate-x-1/2 md:-translate-x-1/2",
                    style.ring,
                    style.dot
                  )}
                >
                  {step.status === "active" && (
                    <span className="absolute inset-0 rounded-full bg-accent animate-ping opacity-75" />
                  )}
                </div>

                <div
                  className={cn(
                    "p-5 md:p-6 rounded-[1.75rem] glass border transition-colors",
                    style.border
                  )}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {step.status === "exploring" ? (
                      <Compass className={cn("w-4 h-4", style.label)} />
                    ) : step.status === "active" ? (
                      <CheckCircle2 className={cn("w-4 h-4", style.label)} />
                    ) : (
                      <ArrowRight className={cn("w-4 h-4", style.label)} />
                    )}
                    <span className={cn("rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wider", style.border, style.label)}>
                      {step.phase}
                    </span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-ink-primary mb-2">{step.title}</h3>
                  <p className="text-sm text-ink-secondary leading-relaxed mb-4">{step.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {step.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-bg-elevated border border-line/40 text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
