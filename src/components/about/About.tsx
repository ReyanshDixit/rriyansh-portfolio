import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label=""
        title="Building software with purpose."
        subtitle=""
        align="center"
        className="mb-12"
      />

      <div className="mx-auto mt-12 max-w-3xl space-y-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="about-note"
        >
          <p className="text-base font-body font-semibold leading-relaxed">
            I&apos;m Reyansh, a Computer Science student with a strong interest in technology, AI,
            and software development. I enjoy learning how things work, exploring new technologies,
            and building projects that solve real-world problems.
          </p>
          <p className="text-base font-body font-semibold leading-relaxed">
            I&apos;m particularly interested in AI/ML and full-stack development, where I can combine
            problem-solving with creativity to build useful applications. I believe there&apos;s always
            something new to learn, and I enjoy turning what I learn into something practical.
          </p>
          <p className="text-base font-body font-semibold leading-relaxed">
            Currently, I&apos;m exploring modern technologies, improving my development skills, and
            working on ideas that bring technology and everyday problems together.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
