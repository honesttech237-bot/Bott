import { motion } from "framer-motion";
import { AlertTriangle, Lock, Gauge, Code2, MessageCircle, Shield } from "lucide-react";

const tips = [
  {
    icon: Lock,
    title: "Keep Your Token Secret",
    description:
      "Never hardcode your bot token. Use environment variables (.env files) and add .env to .gitignore. If your token leaks, revoke it immediately with /revoke in BotFather.",
    type: "security",
  },
  {
    icon: Shield,
    title: "Validate All Input",
    description:
      "Users can send anything to your bot. Always validate and sanitize input before processing. Implement rate limiting to prevent abuse and spam.",
    type: "security",
  },
  {
    icon: Gauge,
    title: "Handle Errors Gracefully",
    description:
      "Wrap your handlers in try/catch blocks. Log errors with context (user_id, message). Send friendly error messages to users instead of crashing.",
    type: "reliability",
  },
  {
    icon: Code2,
    title: "Use Middleware & Plugins",
    description:
      "Most bot frameworks support middleware for logging, rate limiting, authentication, and session management. Don't reinvent the wheel!",
    type: "architecture",
  },
  {
    icon: MessageCircle,
    title: "Design Conversational Flows",
    description:
      "Use finite state machines or conversation handlers for multi-step interactions. Libraries like python-telegram-bot and grammY have built-in support for this.",
    type: "ux",
  },
  {
    icon: AlertTriangle,
    title: "Respect Rate Limits",
    description:
      "Telegram limits bots to ~30 messages/second overall, and 1 message/second per chat. Use message queues for bulk notifications to avoid hitting limits.",
    type: "reliability",
  },
];

export default function TipsSection() {
  return (
    <section id="tips" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0088cc]/5 to-transparent" />
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-4">
            Pro Tips
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Best Practices
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Follow these tips to build secure, reliable, and scalable Telegram bots.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {tips.map((tip, index) => (
            <motion.div
              key={tip.title}
              className="bg-[#17212b] rounded-2xl border border-white/5 p-6 hover:border-amber-500/20 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                  <tip.icon className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-lg">{tip.title}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-semibold tracking-wide ${
                      tip.type === "security"
                        ? "bg-red-500/10 text-red-400 border border-red-500/20"
                        : tip.type === "reliability"
                        ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        : tip.type === "architecture"
                        ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                        : "bg-green-500/10 text-green-400 border border-green-500/20"
                    }`}>
                      {tip.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed">{tip.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
