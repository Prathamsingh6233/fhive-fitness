import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const features = [
  "Full access to the CSL real estate property database",
  "Analyzes market trends, pricing, and property valuations in real time",
  "Answers any real estate question — from lead qualification to investment analysis",
  "Generates daily marketing strategies and competitive insights",
  "Learns from every interaction to serve your clients better",
];

export default function AboutAvatarSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="technology"
      className="relative py-24 overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 bg-charcoal-50/40" />
      <div
        className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.11 72 / 0.04)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative mx-auto" style={{ maxWidth: "420px" }}>
              <div className="rounded-2xl overflow-hidden gold-border-glow">
                <img
                  src="/assets/uploads/screen1-1.png"
                  alt="CSL AI Agent — your real estate intelligence companion"
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: "400px" }}
                />
              </div>
              <div className="absolute -bottom-5 -right-5 bg-charcoal-50 border border-gold/30 rounded-2xl px-5 py-3 shadow-gold-sm">
                <div className="text-gold font-bold text-2xl font-display">
                  45%
                </div>
                <div className="text-foreground/50 text-xs">
                  Faster Insights
                </div>
              </div>
              <div className="absolute -top-5 -left-5 bg-charcoal-50 border border-gold/30 rounded-2xl px-5 py-3 shadow-gold-sm">
                <div className="text-gold font-bold text-2xl font-display">
                  98%
                </div>
                <div className="text-foreground/50 text-xs">Accuracy Rate</div>
              </div>
            </div>
          </motion.div>

          {/* Content column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-1 lg:order-2 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 w-fit">
              <span className="text-gold text-xs font-medium tracking-wider uppercase">
                About the Avatar
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              Your{" "}
              <span className="text-gradient-gold">
                Real Estate Intelligence
              </span>{" "}
              Partner
            </h2>

            <p className="text-foreground/60 text-base leading-relaxed">
              The CSL AI Agent isn&apos;t just a chatbot — she&apos;s a fully
              intelligent, database-powered avatar trained exclusively on real
              estate. She combines the warmth of a real team member with the
              analytical power of enterprise AI, giving your business a decisive
              edge every single day.
            </p>

            <ul className="flex flex-col gap-3">
              {features.map((feat) => (
                <motion.li
                  key={feat}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <span className="text-foreground/70 text-sm">{feat}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
