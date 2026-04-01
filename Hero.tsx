import { motion } from "framer-motion";
import { Bot, Zap, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0088cc]/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0088cc]/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#29b6f6]/8 rounded-full blur-3xl animate-pulse delay-1000" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0088cc]/15 border border-[#0088cc]/25 mb-8">
            <Zap className="w-4 h-4 text-[#29b6f6]" />
            <span className="text-sm text-[#29b6f6] font-medium">The Complete Telegram Bot Guide</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Build Your Own{" "}
          <span className="bg-gradient-to-r from-[#0088cc] via-[#29b6f6] to-[#4fc3f7] bg-clip-text text-transparent">
            Powerful
          </span>
          <br />
          Telegram Bot
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          From zero to a fully functional bot — learn how to create, deploy, and scale
          your own Telegram bot with step-by-step instructions and real code examples.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <a
            href="#steps"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#0088cc] to-[#29b6f6] text-white font-semibold text-lg hover:opacity-90 transition-all shadow-xl shadow-[#0088cc]/25 hover:shadow-[#0088cc]/40 hover:scale-105 transform"
          >
            Get Started Now
          </a>
          <a
            href="#code"
            className="px-8 py-4 rounded-xl border border-white/15 text-white font-semibold text-lg hover:bg-white/5 transition-all hover:border-white/25"
          >
            View Code Examples
          </a>
        </motion.div>

        {/* Bot illustration */}
        <motion.div
          className="relative max-w-md mx-auto"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="bg-[#17212b] rounded-2xl border border-white/10 p-5 shadow-2xl">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-white/5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0088cc] to-[#29b6f6] flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-sm">MyAwesomeBot</div>
                <div className="text-xs text-gray-500">online</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-end">
                <div className="bg-[#2b5278] rounded-2xl rounded-tr-sm px-4 py-2 text-sm max-w-[70%]">
                  /start
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#182533] rounded-2xl rounded-tl-sm px-4 py-2 text-sm max-w-[80%]">
                  👋 Welcome! I'm your powerful bot. Here's what I can do:
                  <div className="mt-2 space-y-1">
                    <div className="text-[#29b6f6]">📊 /stats — View analytics</div>
                    <div className="text-[#29b6f6]">🔔 /notify — Set reminders</div>
                    <div className="text-[#29b6f6]">🤖 /ai — Ask me anything</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.a
          href="#steps"
          className="inline-flex items-center gap-2 mt-12 text-gray-500 hover:text-[#29b6f6] transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-sm">Scroll to learn more</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
