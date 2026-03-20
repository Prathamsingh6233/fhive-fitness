import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gym-dark"
    >
      {/* Background glow orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full animate-glow-orb"
          style={{
            background:
              "radial-gradient(circle, oklch(0.91 0.24 132 / 0.08) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] rounded-full animate-glow-orb"
          style={{
            background:
              "radial-gradient(circle, oklch(0.91 0.24 132 / 0.06) 0%, transparent 70%)",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute top-[40%] left-[40%] w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, oklch(0.91 0.24 132 / 0.04) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.91 0.24 132) 1px, transparent 1px), linear-gradient(90deg, oklch(0.91 0.24 132) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — text */}
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-6 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-lime animate-lime-pulse" />
              <span className="text-xs font-semibold tracking-widest text-lime uppercase">
                Nagpur's Premier Fitness Hub
              </span>
            </div>

            <h1 className="font-bebas text-7xl sm:text-8xl lg:text-9xl leading-none uppercase mb-6 animate-slide-in-left">
              <span className="text-foreground block">UNLEASH</span>
              <span className="text-foreground block">YOUR</span>
              <span
                className="text-lime block"
                style={{ textShadow: "0 0 40px oklch(0.91 0.24 132 / 0.5)" }}
              >
                POWER.
              </span>
            </h1>

            <p
              className="text-gym-muted text-lg leading-relaxed mb-8 max-w-md animate-fade-up"
              style={{ animationDelay: "0.2s", opacity: 0 }}
            >
              Transform your fitness journey at Fhive Fitness — where
              cutting-edge equipment, expert trainers, and an electrifying
              atmosphere converge to unleash your true potential.
            </p>

            <div
              className="flex flex-wrap gap-4 animate-fade-up"
              style={{ animationDelay: "0.4s", opacity: 0 }}
            >
              <button
                type="button"
                onClick={() => handleScroll("#contact")}
                className="flex items-center gap-2 px-8 py-4 bg-lime text-gym-dark font-bold text-sm tracking-widest rounded-full hover:shadow-lime-lg transition-all duration-200 hover:scale-105 active:scale-95"
                data-ocid="hero.primary_button"
              >
                JOIN NOW <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("#plans")}
                className="flex items-center gap-2 px-8 py-4 border border-lime/40 text-lime font-bold text-sm tracking-widest rounded-full hover:bg-lime/10 hover:border-lime transition-all duration-200"
                data-ocid="hero.secondary_button"
              >
                EXPLORE PLANS
              </button>
            </div>

            <div
              className="flex flex-wrap gap-6 mt-10 animate-fade-up"
              style={{ animationDelay: "0.6s", opacity: 0 }}
            >
              {[
                { stat: "500+", label: "Active Members" },
                { stat: "20+", label: "Expert Trainers" },
                { stat: "50+", label: "Equipment Units" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="font-bebas text-3xl text-lime">
                    {item.stat}
                  </div>
                  <div className="text-xs text-gym-muted tracking-widest uppercase">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — gym photo */}
          <div className="relative lg:h-[600px] animate-slide-in-right">
            <div className="relative h-full rounded-2xl overflow-hidden lime-border-glow">
              <img
                src="/assets/uploads/unnamed-6--2.jpg"
                alt="Man training at Fhive Fitness"
                className="w-full h-full object-cover"
                style={{ minHeight: "400px" }}
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-gym-dark/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-gym-dark/40 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 px-4 py-3 bg-gym-card rounded-xl border border-lime/30 glow-lime-sm animate-float">
              <div className="text-xs text-gym-muted tracking-widest uppercase mb-0.5">
                Open Daily
              </div>
              <div className="font-bold text-sm text-foreground">
                5 AM – 11 PM
              </div>
            </div>

            <div
              className="absolute -top-4 -right-4 px-4 py-3 bg-lime rounded-xl glow-lime animate-float"
              style={{ animationDelay: "1.5s" }}
            >
              <div className="text-xs text-gym-dark font-bold tracking-widest uppercase">
                Est. 2020
              </div>
              <div className="font-bebas text-2xl text-gym-dark leading-none">
                FHIVE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => handleScroll("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gym-muted hover:text-lime transition-colors"
        data-ocid="hero.button"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
