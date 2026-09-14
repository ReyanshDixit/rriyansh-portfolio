import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import { PERSONAL } from "@/lib/constants";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionHeading";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${PERSONAL.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const contactOptions = [
    {
      icon: Mail,
      label: "Email",
      value: PERSONAL.email,
      href: `mailto:${PERSONAL.email}`,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      href: PERSONAL.linkedin,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "View my code",
      href: PERSONAL.github,
    },
  ];

  return (
    <SectionWrapper id="contact">
      <SectionHeading
        label="Contact"
        title="Let's build something useful."
        subtitle="Open to internships, freelance projects, collaborations and interesting technical opportunities."
      />

      <div className="mt-16 grid lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-3"
        >
          {contactOptions.map((option) => (
            <a
              key={option.label}
              href={option.href}
              target={option.href.startsWith("mailto") ? undefined : "_blank"}
              rel={option.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-4 p-5 rounded-2xl glass border border-line/40 hover:border-accent/30 transition-all duration-300"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                <option.icon className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-muted uppercase tracking-wider">
                  {option.label}
                </p>
                <p className="text-sm font-semibold text-white group-hover:text-accent transition-colors truncate">
                  {option.value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="p-6 md:p-7 rounded-2xl glass border border-line/40"
        >
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12 gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 text-accent">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-white">Your email client is opening</h3>
              <p className="text-sm text-ink-secondary max-w-xs">
                If it didn't open, send your message directly to {PERSONAL.email}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-sm font-medium text-accent hover:text-accent-dark transition-colors mt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-line/50 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-accent/40 focus:bg-white/8 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-line/50 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-accent/40 focus:bg-white/8 transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-ink-muted uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-line/50 text-white text-sm placeholder:text-ink-muted focus:outline-none focus:border-accent/40 focus:bg-white/8 transition-colors resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              <LiquidButton type="submit" className="w-full justify-center" size="lg">
                <Send className="w-4 h-4" />
                Send Message
              </LiquidButton>
            </form>
          )}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
