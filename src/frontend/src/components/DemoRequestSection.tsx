import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useState } from "react";
import { useRef } from "react";
import { toast } from "sonner";
import { useSubmitDemoRequest } from "../hooks/useQueries";

export default function DemoRequestSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitMutation = useSubmitDemoRequest();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      toast.error("Please fill in your name and email.");
      return;
    }
    try {
      await submitMutation.mutateAsync(form);
      setSubmitted(true);
      toast.success("Demo request submitted! We'll be in touch shortly.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="demo-request" className="relative py-24" ref={ref}>
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.11 72 / 0.05)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          data-ocid="demo.panel"
          className="rounded-3xl p-1"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.11 72 / 0.3), oklch(0.72 0.11 72 / 0.05), oklch(0.72 0.11 72 / 0.15))",
          }}
        >
          <div className="rounded-[22px] bg-charcoal-50 p-8 sm:p-12">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="demo.success_state"
                className="flex flex-col items-center text-center gap-5 py-10"
              >
                <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold">
                  Request Received!
                </h3>
                <p className="text-foreground/60 max-w-md">
                  Thank you for your interest. Our team will contact you within
                  24 hours to schedule your personalized CSL AI Agent demo.
                </p>
                <Button
                  data-ocid="demo.secondary_button"
                  variant="outline"
                  className="border-gold/40 text-gold hover:bg-gold/10 rounded-full mt-2"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Request
                </Button>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left text */}
                <div className="flex flex-col gap-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 w-fit">
                    <span className="text-gold text-xs font-medium tracking-wider uppercase">
                      Get Started
                    </span>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
                    Experience the CSL AI Agent{" "}
                    <span className="text-gradient-gold">Live</span>
                  </h2>
                  <p className="text-foreground/55 text-base leading-relaxed">
                    See exactly how the CSL AI Agent can transform your real
                    estate operations. Book a personalized demo and discover the
                    power of AI-driven market intelligence.
                  </p>
                  <ul className="flex flex-col gap-2 mt-2">
                    {[
                      "Personalized demo of all capabilities",
                      "Live Q&A with real estate data",
                      "Custom integration walkthrough",
                      "No credit card required",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-sm text-foreground/60"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  data-ocid="demo.panel"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="name"
                        className="text-foreground/70 text-xs uppercase tracking-wider"
                      >
                        Name *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        data-ocid="demo.input"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Sarah Chen"
                        className="bg-charcoal border-charcoal-200 focus:border-gold/50 focus:ring-gold/20 rounded-xl"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label
                        htmlFor="email"
                        className="text-foreground/70 text-xs uppercase tracking-wider"
                      >
                        Email *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        data-ocid="demo.input"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="sarah@realestate.com"
                        className="bg-charcoal border-charcoal-200 focus:border-gold/50 focus:ring-gold/20 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="company"
                      className="text-foreground/70 text-xs uppercase tracking-wider"
                    >
                      Company
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      data-ocid="demo.input"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="CSL Properties Inc."
                      className="bg-charcoal border-charcoal-200 focus:border-gold/50 focus:ring-gold/20 rounded-xl"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label
                      htmlFor="message"
                      className="text-foreground/70 text-xs uppercase tracking-wider"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      data-ocid="demo.textarea"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your real estate business and what you'd like the AI agent to help with…"
                      rows={4}
                      className="bg-charcoal border-charcoal-200 focus:border-gold/50 focus:ring-gold/20 rounded-xl resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    data-ocid="demo.submit_button"
                    disabled={submitMutation.isPending}
                    className="w-full rounded-full bg-gold text-charcoal font-semibold hover:bg-gold-light shadow-gold-md hover:shadow-gold-lg transition-all duration-200 py-3 h-auto text-sm"
                  >
                    {submitMutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                        Submitting…
                      </>
                    ) : (
                      "Schedule My Demo — No Credit Card Required"
                    )}
                  </Button>
                </form>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
