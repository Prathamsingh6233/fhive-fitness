import { Check, Star } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const plans = [
  {
    name: "BASIC",
    price: "₹999",
    period: "/month",
    popular: false,
    features: [
      "Access to gym floor",
      "Cardio equipment access",
      "Locker room access",
      "1 fitness assessment",
      "Gym operating hours access",
    ],
  },
  {
    name: "PREMIUM",
    price: "₹1,499",
    period: "/month",
    popular: true,
    features: [
      "Everything in Basic",
      "Group fitness classes",
      "Cycling studio access",
      "Monthly body analysis",
      "2 personal training sessions",
      "Nutrition guidance",
    ],
  },
  {
    name: "ELITE",
    price: "₹1,999",
    period: "/month",
    popular: false,
    features: [
      "Everything in Premium",
      "Unlimited personal training",
      "Priority class booking",
      "Weekly body analysis",
      "Custom meal planning",
      "Guest pass (2/month)",
      "24/7 trainer support",
    ],
  },
];

export default function MembershipPlans() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="plans"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 bg-gym-dark relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, oklch(0.91 0.24 132 / 0.07) 0%, transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-block px-3 py-1.5 rounded-full border border-lime/30 bg-lime/5 mb-4">
            <span className="text-xs font-semibold tracking-[0.2em] text-lime uppercase">
              Membership Plans
            </span>
          </div>
          <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground leading-none">
            INVEST IN YOUR <span className="text-lime">FITNESS</span>
          </h2>
          <p className="text-gym-muted mt-4 max-w-md mx-auto">
            Choose the plan that fuels your ambition. No hidden fees. Cancel
            anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 border transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              } ${
                plan.popular
                  ? "border-lime bg-gym-card glow-lime"
                  : "border-gym-border bg-gym-card hover:border-lime/40 hover:shadow-lime-sm"
              }`}
              style={{ transitionDelay: `${i * 150}ms` }}
              data-ocid={`plans.item.${i + 1}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1.5 bg-lime rounded-full">
                  <Star className="w-3 h-3 text-gym-dark" fill="currentColor" />
                  <span className="text-xs font-bold text-gym-dark tracking-widest">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="mb-6">
                <div
                  className={`font-bebas text-xl tracking-widest mb-2 ${plan.popular ? "text-lime" : "text-gym-muted"}`}
                >
                  {plan.name}
                </div>
                <div className="flex items-end gap-1">
                  <span className="font-bebas text-5xl text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-gym-muted text-sm mb-2">
                    {plan.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check
                      className={`w-4 h-4 flex-shrink-0 ${plan.popular ? "text-lime" : "text-lime/60"}`}
                    />
                    <span className="text-sm text-foreground/80">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`w-full py-3 rounded-full font-bold text-sm tracking-widest transition-all duration-200 ${
                  plan.popular
                    ? "bg-lime text-gym-dark hover:shadow-lime-md hover:scale-105"
                    : "border border-lime/40 text-lime hover:bg-lime/10 hover:border-lime"
                }`}
                data-ocid={`plans.primary_button.${i + 1}`}
                onClick={() =>
                  document
                    .querySelector("#contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                SELECT PLAN
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
