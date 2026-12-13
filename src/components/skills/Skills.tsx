import { EditorialCTA, EditorialHeading } from "@/components/ui/EditorialTypography";

export function Skills() {
  return (
    <section className="sketch" id="skills">
      <EditorialHeading label="Skills" title="The stack" accent="I work with" />
      <EditorialCTA href="/skills" caption="Explore the languages and tools I use.">View skills</EditorialCTA>
    </section>
  );
}
