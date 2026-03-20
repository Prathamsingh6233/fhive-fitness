import { Activity, Bike, Dumbbell, Heart } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const facilities = [
  {
    icon: Heart,
    title: "Cardio Zone",
    description:
      "Premium treadmills, ellipticals, and rowing machines to elevate your heart rate and burn calories efficiently.",
    image: "/assets/uploads/unnamed-2--7.webp",
  },
  {
    icon: Dumbbell,
    title: "Strength Area",
    description:
      "Full free-weight section, power racks, and cable machines for complete muscle development and strength gains.",
    image: "/assets/uploads/unnamed-6--2.jpg",
  },
  {
    icon: Bike,
    title: "Cycling Studio",
    description:
      "Dedicated indoor cycling studio with high-energy spin classes led by certified instructors.",
    image: "/assets/uploads/unnamed-5--5.jpg",
  },
  {
    icon: Activity,
    title: "Functional Training",
    description:
      "Open floor space with functional training equipment for HIIT, CrossFit-style workouts, and athletic conditioning.",
    image: "/assets/generated/gym-functional-training.dim_800x600.jpg",
  },
];

export default function FacilitiesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="facilities"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.11 0.004 210)" }}
    >
      <div
        className="absolute left-0 top-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.91 0.24 132 / 0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-block px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
              World-Class Facilities
            </span>
          </div>
          <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground leading-none">
            TRAIN IN THE <span className="text-lime">BEST</span> ENVIRONMENT
          </h2>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {facilities.map((facility, i) => {
            const Icon = facility.icon;
            return (
              <div
                key={facility.title}
                className={`group relative rounded-2xl overflow-hidden border border-gym-border card-hover transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
                data-ocid={`facilities.item.${i + 1}`}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gym-card via-gym-card/40 to-transparent" />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-lime rounded-lg flex items-center justify-center glow-lime-sm">
                    <Icon className="w-5 h-5 text-gym-dark" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-gym-card">
                  <h3 className="font-bebas text-2xl text-foreground uppercase mb-2 group-hover:text-lime transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-gym-muted text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
