import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const classes = [
  {
    title: "STRENGTH TRAINING",
    subtitle: "Mon, Wed, Fri • 7:00 AM",
    description:
      "Build raw power and muscle with progressive overload techniques guided by our certified strength coaches.",
    image: "/assets/uploads/unnamed-6--2.jpg",
    tag: "Power",
  },
  {
    title: "CARDIO BLAST",
    subtitle: "Tue, Thu, Sat • 6:00 AM",
    description:
      "High-energy cardio sessions combining treadmill intervals, rowing, and functional movements to torch calories.",
    image: "/assets/uploads/unnamed-2--7.webp",
    tag: "Endurance",
  },
  {
    title: "CYCLING",
    subtitle: "Daily • 8:00 AM & 6:00 PM",
    description:
      "Indoor cycling classes with pumping music and expert instructors to push your cardiovascular limits.",
    image: "/assets/uploads/unnamed-5--5.jpg",
    tag: "Energy",
  },
  {
    title: "YOGA & FLEXIBILITY",
    subtitle: "Mon, Wed, Fri • 9:00 AM",
    description:
      "Restore balance, improve flexibility and mental clarity with our guided yoga and stretching programs.",
    image: "/assets/uploads/unnamed-2--6.jpg",
    tag: "Balance",
  },
];

export default function ClassesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="classes"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.11 0.004 210)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-block px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
              Group Classes
            </span>
          </div>
          <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground leading-none">
            CLASSES FOR <span className="text-lime">EVERY</span> LEVEL
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {classes.map((cls, i) => (
            <div
              key={cls.title}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
              data-ocid={`classes.item.${i + 1}`}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={cls.image}
                  alt={cls.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                {/* Hover lime overlay */}
                <div className="absolute inset-0 bg-lime/0 group-hover:bg-lime/10 transition-all duration-300" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-2 py-0.5 bg-lime text-gym-dark text-[10px] font-bold tracking-widest rounded-sm mb-2">
                  {cls.tag}
                </span>
                <h3 className="font-bebas text-2xl text-white uppercase mb-1 group-hover:text-lime transition-colors">
                  {cls.title}
                </h3>
                <p className="text-white/60 text-xs mb-2">{cls.subtitle}</p>
                <p className="text-white/70 text-sm leading-relaxed hidden group-hover:block transition-all">
                  {cls.description}
                </p>
                <div className="flex items-center gap-1 text-lime text-xs font-semibold mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ArrowRight className="w-3 h-3" />
                </div>
              </div>

              {/* Lime border on hover */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-lime/50 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
