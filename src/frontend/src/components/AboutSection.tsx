import { CheckCircle2 } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const highlights = [
  "State-of-the-art equipment from world-class brands",
  "Expert certified trainers with personalized programs",
  "Spacious 5000 sq ft facility in Trimurti Nagar",
  "Dedicated zones for cardio, strength & flexibility",
  "Hygienic, air-conditioned environment year-round",
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-gym-dark relative overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.91 0.24 132 / 0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative rounded-2xl overflow-hidden lime-border-glow">
              <img
                src="/assets/uploads/unnamed-3--4.jpg"
                alt="Fhive Fitness entrance"
                className="w-full object-cover h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gym-dark/50 to-transparent" />
            </div>
            {/* Corner accent */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-lime rounded-tl-xl" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-lime rounded-br-xl" />
          </div>

          {/* Right — text */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="inline-block px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-4">
              <span className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
                About Us
              </span>
            </div>

            <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground mb-6 leading-none">
              WHERE <span className="text-lime">CHAMPIONS</span>
              <br />
              ARE MADE
            </h2>

            <p className="text-gym-muted text-base leading-relaxed mb-6">
              Located in the heart of Trimurti Nagar, Nagpur, Fhive Fitness —
              The Fitness Hive — is more than a gym. It's a community built on
              dedication, sweat, and transformation. Since our founding, we've
              been committed to helping every member unlock their true athletic
              potential.
            </p>
            <p className="text-gym-muted text-base leading-relaxed mb-8">
              Whether you're a beginner taking your first step or a seasoned
              athlete pushing your limits, Fhive Fitness provides the
              environment, equipment, and expert guidance you need to succeed.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-lime mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-foreground/80">{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex gap-8">
              {[
                { num: "4+", label: "Years Strong" },
                { num: "500+", label: "Members" },
                { num: "4.9★", label: "Rating" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="font-bebas text-3xl text-lime">
                    {item.num}
                  </div>
                  <div className="text-xs text-gym-muted tracking-widest uppercase">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
