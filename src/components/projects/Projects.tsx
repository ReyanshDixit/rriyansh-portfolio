import BlockPortfolio9 from "@/components/ui/block-portfolio-9";

export function Projects({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  return <BlockPortfolio9 onSelectProject={onSelectProject} />;
}
