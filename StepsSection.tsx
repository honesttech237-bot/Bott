import { motion } from "framer-motion";
import { MessageCircle, Key, Code2, Server, Rocket, CheckCircle2 } from "lucide-react";

const steps = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Talk to BotFather",
    description: "Open Telegram and search for @BotFather. Send /newbot to start creating your bot. Choose a name and a unique username ending in 'bot'.",
    details: [
      "Open Telegram and search for @BotFather",
      'Send the /newbot command',
      "Choose a display name (e.g., 'My Awesome Bot')",
      "Pick a unique username ending in 'bot' (e.g., my_awesome_bot)",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Key,
    number: "02",
    title: "Get Your API Token",
    description: "BotFather will give you an HTTP API token. This is your bot's secret key — keep it safe! It looks like: 123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11",
    details: [
      "Copy the token BotFather gives you",
      "Store it securely (use environment variables)",
      "Never commit it to public repositories",
      "You can regenerate it with /revoke if compromised",
    ],
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Code2,
    number: "03",
    title: "Choose a Framework",
    description: "Pick a programming language and bot library. Python (python-telegram-bot, aiogram), Node.js (telegraf, grammY), and many others are available.",
    details: [
      "Python: python-telegram-bot, aiogram, Telebot",
      "Node.js: Telegraf, grammY, node-telegram-bot-api",
      "Go: telebot, telegram-bot-api",
      "Rust, Java, PHP, Ruby — libraries for all!",
    ],
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Server,
    number: "04",
    title: "Write Your Bot Logic",
    description: "Set up command handlers, message processors, inline keyboards, and callback handlers. Add your custom business logic and integrations.",
    details: [
      "Handle /start, /help, and custom commands",
      "Process text, photos, videos, and documents",
      "Create inline keyboards & callback queries",
      "Integrate with databases, APIs, and AI services",
    ],
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Rocket,
    number: "05",
    title: "Deploy & Go Live",
    description: "Deploy your bot to a cloud server so it runs 24/7. Popular options include Railway, Render, VPS, AWS, or even a Raspberry Pi!",
    details: [
      "Railway, Render, Fly.io — free tiers available",
      "AWS Lambda for serverless (webhook mode)",
      "DigitalOcean, Linode — VPS for full control",
      "Set up webhooks for production reliability",
    ],
    color: "from-pink-500 to-rose-500",
  },
];

export default function StepsSection() {
  return (
    <section id="steps" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0088cc]/5 to-transparent" />
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-[#0088cc]/10 border border-[#0088cc]/20 text-[#29b6f6] text-sm font-medium mb-4">
            Step by Step
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            5 Steps to Your Own Bot
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Creating a Telegram bot is easier than you think. Follow these steps and you'll have a working bot in minutes.
          </p>
        </motion.div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="group relative"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-[#17212b] rounded-2xl border border-white/5 hover:border-white/10 transition-all p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}
                    >
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-gray-500">STEP {step.number}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-400 mb-4">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-[#29b6f6] flex-shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
