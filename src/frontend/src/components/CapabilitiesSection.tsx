import { BarChart3, Database, Megaphone, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const cards = [
  {
    icon: Database,
    title: "Database Access & Analysis",
    description:
      "Direct, real-time access to the entire CSL real estate property database. Search, filter, and cross-reference thousands of listings instantly for any query.",
    highlight: "Full DB Access",
  },
  {
    icon: BarChart3,
    title: "Daily Market Insights",
    description:
      "Receive fresh property trends, pricing intelligence, and market movement reports every day. Stay one step ahead with data-backed forecasts.",
    highlight: "Real-Time Data",
  },
  {
    icon: Megaphone,
    title: "Marketing Strategy",
    description:
      "Get tailored campaign ideas, content suggestions, and growth recommendations based on your specific portfolio and local market conditions.",
    highlight: "AI-Powered",
  },
  {
    icon: MessageCircle,
    title: "24/7 Q&A",
    description:
      "Ask anything — property valuations, investment ROI, lead qualification criteria, legal checkpoints. Get expert-level answers instantly, around the clock.",
    highlight: "Always On",
  },
];

export default function CapabilitiesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-24" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 mb-4">
            <span className="text-gold text-xs font-medium tracking-wider uppercase">
              Capabilities
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Unmatched{" "}
            <span className="text-gradient-gold">AI Capabilities</span>
          </h2>
          <p className="text-foreground/55 max-w-xl mx-auto text-base">
            Everything your real estate business needs — wrapped in a single
            intelligent agent that works tirelessly on your behalf.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.55 }}
              className="group relative bg-charcoal-50 border border-charcoal-200 rounded-2xl p-6 flex flex-col gap-4 hover:border-gold/40 hover:shadow-gold-sm transition-all duration-300 cursor-default"
            >
              {/* Gold icon badge */}
              <div className="w-11 h-11 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center group-hover:bg-gold/15 transition-colors duration-200">
                <card.icon className="w-5 h-5 text-gold" />
              </div>

              <div className="flex flex-col gap-2 flex-1">
                <span className="text-gold text-xs font-medium tracking-wider uppercase">
                  {card.highlight}
                </span>
                <h3 className="font-display text-base font-bold text-foreground">
                  {card.title}
                </h3>
                <p className="text-foreground/55 text-sm leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Bottom shimmer on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
