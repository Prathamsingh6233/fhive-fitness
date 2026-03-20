import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Loader2, Send } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useGetChatHistory, useSendMessage } from "../hooks/useQueries";

const SESSION_ID = BigInt(1);

const suggestedQuestions = [
  "What's the current market trend?",
  "Give me a pricing analysis for luxury properties",
  "Best marketing strategy for high-value listings",
  "How to qualify real estate leads faster?",
  "Top 3 investment areas right now",
];

const DOTS = ["dot-0", "dot-1", "dot-2"];

export default function ChatDemoSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: history = [], isLoading } = useGetChatHistory(SESSION_ID);
  const sendMsg = useSendMessage();

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to bottom when history updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history.length]);

  const handleSend = (msg?: string) => {
    const text = (msg ?? input).trim();
    if (!text) return;
    setInput("");
    sendMsg.mutate({ sessionId: SESSION_ID, message: text });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="chat-demo" className="relative py-24" ref={ref}>
      <div
        className="absolute inset-0"
        style={{ background: "oklch(0.10 0.001 60 / 0.6)" }}
      />
      <div
        className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.72 0.11 72 / 0.05)" }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-gold text-xs font-medium tracking-wider uppercase">
              Live Chat Demo
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Try the <span className="text-gradient-gold">CSL AI Agent</span> Now
          </h2>
          <p className="text-foreground/55 max-w-xl mx-auto text-base">
            Ask anything about real estate — market analysis, pricing strategy,
            investment advice, or marketing tactics. The AI agent is ready.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="font-display text-xl font-bold mb-2">
                Suggested Questions
              </h3>
              <p className="text-foreground/50 text-sm">
                Click any question to send it directly to the AI agent.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {suggestedQuestions.map((q, i) => (
                <motion.button
                  key={q}
                  type="button"
                  initial={{ opacity: 0, x: -15 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.07 }}
                  data-ocid={`chat.secondary_button.${i + 1}`}
                  onClick={() => handleSend(q)}
                  disabled={sendMsg.isPending}
                  className="text-left px-4 py-3 rounded-xl bg-charcoal-50 border border-charcoal-200 text-foreground/70 text-sm hover:border-gold/50 hover:text-gold hover:bg-gold/5 transition-all duration-200 disabled:opacity-50"
                >
                  {q}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl bg-charcoal-50 border border-gold/20 mt-2">
              <div className="relative shrink-0">
                <img
                  src="/assets/uploads/screen1-1.png"
                  alt="CSL AI Avatar"
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold/40"
                  style={{ objectPosition: "center top" }}
                />
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-400 border-2 border-charcoal-50" />
              </div>
              <div>
                <div className="font-semibold text-sm text-foreground">
                  CSL AI Agent
                </div>
                <div className="text-xs text-green-400">
                  ● Active — Ready to help
                </div>
                <div className="text-xs text-foreground/40 mt-0.5">
                  Real Estate Intelligence
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — chat widget */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-ocid="chat.panel"
            className="flex flex-col rounded-2xl overflow-hidden gold-border-glow bg-charcoal-50"
            style={{ height: "480px" }}
          >
            <div className="flex items-center gap-3 px-4 py-3 bg-charcoal-100 border-b border-charcoal-200 shrink-0">
              <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-gold" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">
                  CSL Chat
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  <span className="text-xs text-green-400">
                    Avatar • Active
                  </span>
                </div>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3"
            >
              {isLoading ? (
                <div
                  data-ocid="chat.loading_state"
                  className="flex justify-center items-center h-full"
                >
                  <Loader2 className="w-6 h-6 text-gold animate-spin" />
                </div>
              ) : history.length === 0 ? (
                <div
                  data-ocid="chat.empty_state"
                  className="flex flex-col items-center justify-center h-full gap-3 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-gold" />
                  </div>
                  <p className="text-foreground/40 text-sm">
                    Hello! I&apos;m your CSL Real Estate AI Agent.
                    <br />
                    Ask me anything about the market.
                  </p>
                </div>
              ) : (
                history.map((msg, i) => (
                  <div
                    key={msg.timestamp.toString()}
                    className={`flex ${
                      msg.isUser ? "justify-end" : "justify-start"
                    } gap-2`}
                    data-ocid={`chat.item.${i + 1}`}
                  >
                    {!msg.isUser && (
                      <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5 text-gold" />
                      </div>
                    )}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.isUser
                          ? "bg-gold text-charcoal font-medium rounded-tr-sm"
                          : "bg-charcoal-100 text-foreground/80 border border-charcoal-200 rounded-tl-sm"
                      }`}
                    >
                      {msg.message}
                    </div>
                  </div>
                ))
              )}
              {sendMsg.isPending && (
                <div className="flex justify-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-gold/15 border border-gold/25 flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5 text-gold" />
                  </div>
                  <div className="bg-charcoal-100 border border-charcoal-200 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {DOTS.map((id, d) => (
                        <span
                          key={id}
                          className="w-1.5 h-1.5 rounded-full bg-gold/60 animate-bounce"
                          style={{ animationDelay: `${d * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="px-4 py-3 border-t border-charcoal-200 flex gap-2 shrink-0">
              <Input
                data-ocid="chat.input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about market trends, pricing, strategy…"
                disabled={sendMsg.isPending}
                className="flex-1 bg-charcoal border-charcoal-200 text-sm placeholder:text-foreground/30 focus:border-gold/50 focus:ring-gold/20 rounded-xl"
              />
              <Button
                type="button"
                data-ocid="chat.submit_button"
                onClick={() => handleSend()}
                disabled={!input.trim() || sendMsg.isPending}
                className="bg-gold hover:bg-gold-light text-charcoal w-10 h-10 p-0 rounded-xl shrink-0"
              >
                {sendMsg.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
