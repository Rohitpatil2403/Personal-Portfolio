import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin } from "lucide-react";
import {
  GitHubIcon,
  LinkedInIcon,
  TwitterIcon,
} from "../components/SocialIcons";
import SectionHeading from "../components/SectionHeading";
import SectionContainer from "../components/SectionContainer";
import { personal } from "../data/personal";

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  twitter: TwitterIcon,
};

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="relative w-full py-20 md:py-28 lg:py-32" aria-label="Contact">
      <div className="absolute inset-0 mesh-gradient opacity-40" />

      <SectionContainer className="relative">
        <SectionHeading
          label="Contact"
          title="Let's Build Something"
          description="Have a project in mind or want to connect? I'd love to hear from you."
          align="center"
        />

        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full rounded-2xl glass-strong p-6 sm:p-8 lg:col-span-2"
          >
            <h3 className="font-display text-xl font-bold">Get in Touch</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Whether it's a collaboration, job opportunity, or just a tech
              conversation — my inbox is always open.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center gap-3 text-sm text-muted transition-colors hover:text-accent"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
                  <Mail size={16} />
                </div>
                <span className="break-all">{personal.email}</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-muted">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
                  <MapPin size={16} />
                </div>
                {personal.location}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              {personal.social.map((link) => {
                const Icon = socialIcons[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl glass text-muted transition-all hover:bg-accent/10 hover:text-accent"
                    aria-label={link.name}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="w-full rounded-2xl glass-strong p-6 sm:p-8 lg:col-span-3"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="w-full">
                <label htmlFor="name" className="mb-2 block text-xs font-medium text-muted">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-text outline-none transition-all placeholder:text-muted/50 focus:border-accent/30 focus:ring-1 focus:ring-accent/20"
                  placeholder="Your name"
                />
              </div>
              <div className="w-full">
                <label htmlFor="email" className="mb-2 block text-xs font-medium text-muted">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-text outline-none transition-all placeholder:text-muted/50 focus:border-accent/30 focus:ring-1 focus:ring-accent/20"
                  placeholder="you@email.com"
                />
              </div>
            </div>

            <div className="mt-5 w-full">
              <label htmlFor="message" className="mb-2 block text-xs font-medium text-muted">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-text outline-none transition-all placeholder:text-muted/50 focus:border-accent/30 focus:ring-1 focus:ring-accent/20"
                placeholder="Tell me about your project..."
              />
            </div>

            <motion.button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-medium text-background transition-all hover:shadow-[0_0_30px_rgba(96,165,250,0.25)] sm:w-auto"
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? (
                "Message Sent!"
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </SectionContainer>

      <footer className="relative mx-auto mt-16 w-full max-w-7xl border-t border-white/5 px-4 pt-8 pb-10 sm:mt-24 sm:px-6 sm:pb-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} Rohit Patil. Crafted with precision.
          </p>
          <p className="font-mono text-xs text-muted/60">
            Built with React · Vite · Tailwind · Framer Motion
          </p>
        </div>
      </footer>
    </section>
  );
}
