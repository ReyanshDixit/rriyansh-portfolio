import BlockPortfolio9 from "@/components/ui/block-portfolio-9";

export function Projects({ onSelectProject }: { onSelectProject?: (id: string) => void }) {
  void onSelectProject;
  return <BlockPortfolio9 />;
}
