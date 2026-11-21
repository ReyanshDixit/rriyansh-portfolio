import { motion } from "framer-motion";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <SectionWrapper id="about">
      <SectionHeading
        label=""
        title="About Reyansh Dixit"
        subtitle=""
        align="center"
        className="mb-12"
      />

      <div className="mx-auto mt-8 w-full max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="space-y-5 text-ink-primary [font-family:'Roboto_Serif',serif] font-extralight [font-optical-sizing:auto] [font-variation-settings:'wdth'_150,'GRAD'_72] [&>p]:max-w-none [&>p]:[font-family:inherit] [&>p]:text-base [&>p]:leading-[1.75] lg:[&>p]:text-lg"
        >
          <p>
            Reyansh Dixit (founder of iamreyansh.online) is a full-stack website developer, AI agent builder, and custom Telegram bot creator specializing in modern, responsive web experiences and intelligent automation.
          </p>
          <p>
            I&apos;m particularly interested in AI/ML and full-stack development, where I can combine
            problem-solving with creativity to build useful applications. I believe there&apos;s always
            something new to learn, and I enjoy turning what I learn into something practical.
          </p>
          <p>
            Currently, I&apos;m exploring modern technologies, improving my development skills, and
            working on ideas that bring technology and everyday problems together.
          </p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
