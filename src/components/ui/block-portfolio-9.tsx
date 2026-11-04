import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";

const LIGHT_SKY_BLUE = "bg-[#87cefa]";

export default function BlockPortfolio9() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className="relative bg-[#f0f7ff] py-24 sm:py-32 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl text-foreground sm:text-4xl lg:text-5xl font-bold tracking-tight">
              Creative Solutions To <br className="hidden sm:inline" />
              Improve Your Business
            </h2>
            <p className="mt-4 text-base text-secondary sm:text-lg">
              Only those who risk going too far can possibly find out how far
              one can go.
            </p>
          </div>
          <Button
            size="lg"
            className="rounded-full hover:translate-y-1 hover:opacity-90 bg-accent text-accent-foreground"
          >
            View Portfolio
          </Button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {featured.map((project, idx) => (
            <div
              key={project.id}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] ${LIGHT_SKY_BLUE} ${
                idx % 2 === 0 ? "md:col-span-7" : "md:col-span-5"
              } h-[380px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:h-[450px] lg:h-[480px]`}
            >
              {/* Text Content */}
              <div className="absolute top-8 right-8 left-8 z-20 flex flex-col gap-2 sm:top-10 sm:right-10 sm:left-10">
                <h3 className="text-2xl font-bold text-[#0f172a] sm:text-3xl">
                  {project.name}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-[#0f172a]/90 sm:text-base">
                  {project.tagline}
                </p>
              </div>

              {/* Project Image */}
              <div className="mt-auto flex w-full justify-center overflow-hidden">
                <img
                  src={project.cover}
                  alt={project.name}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
