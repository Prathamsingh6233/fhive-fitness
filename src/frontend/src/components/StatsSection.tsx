import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    value: 500,
    suffix: "+",
    label: "Properties Analyzed Daily",
    description: "Every single day",
  },
  {
    value: 98,
    suffix: "%",
    label: "Accuracy Rate",
    description: "Data-driven precision",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Availability",
    description: "Always on, never tired",
  },
  {
    value: 45,
    suffix: "%",
    label: "Faster Insights",
    description: "vs. traditional methods",
  },
];

function AnimatedCounter({
  target,
  suffix,
  duration = 1800,
}: { target: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  const started = useRef(false);
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true });

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const steps = 50;
    const interval = duration / steps;
    let step = 0;
    ref.current = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (step >= steps) {
        if (ref.current) clearInterval(ref.current);
        setCount(target);
      }
    }, interval);
    return () => {
      if (ref.current) clearInterval(ref.current);
    };
  }, [inView, target, duration]);

  return (
    <span ref={containerRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stats" className="relative py-24 overflow-hidden" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.10 0.002 65)" }}
      />
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.11 72 / 0.06)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Real Results,{" "}
            <span className="text-gradient-gold">Proven Numbers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-charcoal-50 border border-charcoal-200 hover:border-gold/30 hover:shadow-gold-sm transition-all duration-300"
              data-ocid={`stats.card.${i + 1}`}
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-gold mb-1">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-semibold text-sm text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-foreground/40 text-xs">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
