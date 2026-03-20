import { CheckCircle, Clock, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useScrollReveal } from "../hooks/useScrollReveal";

const planOptions = [
  "Basic — ₹999/month",
  "Premium — ₹1,499/month",
  "Elite — ₹1,999/month",
  "Not sure yet",
];

interface FormState {
  name: string;
  phone: string;
  email: string;
  message: string;
  plan: string;
}

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    message: "",
    plan: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.email) {
      toast.error("Please fill in your name, phone, and email.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("We'll contact you within 24 hours. Welcome to the Hive!");
    }, 1200);
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: "oklch(0.11 0.004 210)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 100%, oklch(0.91 0.24 132 / 0.07) 0%, transparent 60%)",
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
              Get In Touch
            </span>
          </div>
          <h2 className="font-bebas text-5xl lg:text-6xl uppercase text-foreground leading-none">
            START YOUR <span className="text-lime">JOURNEY</span> TODAY
          </h2>
          <p className="text-gym-muted mt-4 max-w-md mx-auto">
            Book a free trial, inquire about membership, or just come say hi.
            We'd love to have you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-lime/10 border border-lime/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-lime" />
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    Address
                  </div>
                  <div className="text-gym-muted text-sm leading-relaxed">
                    Plot no.04, 2nd floor, Shree Radhe Govind,
                    <br />
                    Mankapur Ring Rd, Ward Number 3,
                    <br />
                    Trimurti Nagar, Nagpur, Maharashtra 440022
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-lime/10 border border-lime/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-lime" />
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    Phone
                  </div>
                  <div className="text-gym-muted text-sm">
                    Call or WhatsApp us anytime
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-lime/10 border border-lime/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-lime" />
                </div>
                <div>
                  <div className="font-semibold text-foreground mb-1">
                    Hours
                  </div>
                  <div className="text-gym-muted text-sm">
                    Monday – Saturday: 5:00 AM – 11:00 PM
                    <br />
                    Sunday: 6:00 AM – 9:00 PM
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="relative rounded-2xl overflow-hidden border border-gym-border h-48">
              <img
                src="/assets/uploads/unnamed-3--4.jpg"
                alt="Fhive Fitness location"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gym-dark/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-lime mx-auto mb-2" />
                  <div className="text-sm font-semibold text-foreground">
                    Trimurti Nagar, Nagpur
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="bg-gym-card rounded-2xl border border-gym-border p-8 lime-border-glow">
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center py-12 text-center"
                  data-ocid="contact.success_state"
                >
                  <div className="w-16 h-16 bg-lime/10 border border-lime rounded-full flex items-center justify-center mb-4 glow-lime">
                    <CheckCircle className="w-8 h-8 text-lime" />
                  </div>
                  <h3 className="font-bebas text-3xl text-foreground mb-2">
                    YOU'RE IN!
                  </h3>
                  <p className="text-gym-muted text-sm">
                    Thanks,{" "}
                    <span className="text-lime font-semibold">{form.name}</span>
                    ! Our team will reach out within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="mt-6 px-6 py-2.5 border border-lime/40 text-lime text-sm font-semibold rounded-full hover:bg-lime/10 transition-colors"
                    onClick={() => setSubmitted(false)}
                    data-ocid="contact.secondary_button"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  data-ocid="contact.panel"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold tracking-widest text-gym-muted uppercase mb-2"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-gym-card2 border border-gym-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-gym-muted focus:outline-none focus:border-lime/60 focus:ring-1 focus:ring-lime/30 transition-all"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold tracking-widest text-gym-muted uppercase mb-2"
                      >
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-gym-card2 border border-gym-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-gym-muted focus:outline-none focus:border-lime/60 focus:ring-1 focus:ring-lime/30 transition-all"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-widest text-gym-muted uppercase mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                      className="w-full bg-gym-card2 border border-gym-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-gym-muted focus:outline-none focus:border-lime/60 focus:ring-1 focus:ring-lime/30 transition-all"
                      data-ocid="contact.input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-plan"
                      className="block text-xs font-semibold tracking-widest text-gym-muted uppercase mb-2"
                    >
                      Plan Interest
                    </label>
                    <select
                      id="contact-plan"
                      value={form.plan}
                      onChange={(e) => handleChange("plan", e.target.value)}
                      className="w-full bg-gym-card2 border border-gym-border rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-lime/60 focus:ring-1 focus:ring-lime/30 transition-all"
                      data-ocid="contact.select"
                    >
                      <option value="">Select a plan...</option>
                      {planOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-widest text-gym-muted uppercase mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      placeholder="Tell us about your fitness goals..."
                      rows={4}
                      className="w-full bg-gym-card2 border border-gym-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-gym-muted focus:outline-none focus:border-lime/60 focus:ring-1 focus:ring-lime/30 transition-all resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-lime text-gym-dark font-bold text-sm tracking-widest rounded-full hover:shadow-lime-lg transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                    data-ocid="contact.submit_button"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-gym-dark/30 border-t-gym-dark rounded-full animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        SEND ENQUIRY <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
