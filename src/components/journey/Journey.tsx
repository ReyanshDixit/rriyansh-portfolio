import { journeySteps } from "@/lib/journey";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

export function Journey() {
  return (
    <SectionWrapper id="journey" className="bg-bg-elevated/30">
      <SectionHeading
        label="Journey"
        title="Where I am today. Where I’m headed next."
        subtitle="A clear view of what I’m building now and the skills I’m deliberately growing next."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2 md:gap-5">
        {journeySteps.map((step, index) => (
          <article
            key={step.phase}
            className={`rounded-[1.75rem] border border-line/50 p-6 ${index === 0 ? "bg-bg-card md:col-span-2" : "bg-bg-elevated"}`}
          >
            <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">{step.phase}</p>
            <h3 className="mt-3 text-xl text-ink-primary">{step.title}</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">{step.description}</p>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">{step.items.join(" · ")}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
