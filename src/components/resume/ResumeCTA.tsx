import { motion } from "framer-motion";
import { FileDown, FileText } from "lucide-react";
import { PERSONAL, RESUME_AVAILABLE } from "@/lib/constants";
import { SectionWrapper } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export function ResumeCTA() {
  return (
    <SectionWrapper id="resume">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative p-8 md:p-16 rounded-3xl blush-panel overflow-hidden text-center shadow-[0_20px_70px_rgba(69,17,17,0.10)]"
      >
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-[120px] opacity-20 bg-accent pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-2xl mx-auto">
          <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 text-accent">
            <FileText className="w-8 h-8" />
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-ink-primary text-balance">
              Want the complete picture?
            </h2>
            <p className="text-base md:text-lg text-ink-secondary leading-relaxed text-balance">
              Explore my experience, projects, skills and technical journey in my resume.
            </p>
          </div>

          <LiquidButton href={PERSONAL.resumeUrl} download className="mt-2">
            <FileDown className="w-5 h-5" />
            Download Resume
          </LiquidButton>

          {!RESUME_AVAILABLE && (
            <p className="text-xs text-ink-muted mt-2">
              Resume file will be available soon — contact me directly for a copy.
            </p>
          )}
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
