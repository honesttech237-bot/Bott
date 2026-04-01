import { motion } from "framer-motion";
import { ArrowRight, Bot, Globe, Cpu, Layers } from "lucide-react";

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-4">
            Architecture
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            How It All Works
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Understanding the architecture helps you build reliable and scalable bots.
          </p>
        </motion.div>

        {/* Architecture Diagram */}
        <motion.div
          className="bg-[#17212b] rounded-2xl border border-white/5 p-6 sm:p-10 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            {/* User */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 flex items-center justify-center mb-3">
                <span className="text-3xl">👤</span>
              </div>
              <h4 className="font-semibold text-sm">User</h4>
              <p className="text-xs text-gray-500 mt-1">Sends messages via Telegram app</p>
            </div>

            <div className="flex items-center justify-center text-gray-600 rotate-90 md:rotate-0">
              <ArrowRight className="w-6 h-6" />
            </div>

            {/* Telegram API */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0088cc]/20 to-[#29b6f6]/20 border border-[#0088cc]/20 flex items-center justify-center mb-3">
                <Globe className="w-7 h-7 text-[#29b6f6]" />
              </div>
              <h4 className="font-semibold text-sm">Telegram API</h4>
              <p className="text-xs text-gray-500 mt-1">api.telegram.org routes messages</p>
            </div>

            <div className="flex items-center justify-center text-gray-600 rotate-90 md:rotate-0">
              <ArrowRight className="w-6 h-6" />
            </div>

            {/* Your Bot */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/20 flex items-center justify-center mb-3">
                <Bot className="w-7 h-7 text-green-400" />
              </div>
              <h4 className="font-semibold text-sm">Your Bot Server</h4>
              <p className="text-xs text-gray-500 mt-1">Processes & responds</p>
            </div>
          </div>

          {/* Methods */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-[#0e1621] rounded-xl border border-white/5 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-blue-400" />
                </div>
                <h4 className="font-semibold">Polling Mode</h4>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">Development</span>
              </div>
              <p className="text-sm text-gray-400 mb-3">
                Your bot repeatedly asks Telegram "Any new messages?" using <code className="text-[#29b6f6] bg-[#0088cc]/10 px-1.5 py-0.5 rounded">getUpdates</code>.
              </p>
              <ul className="text-xs text-gray-500 space-y-1.5">
                <li>✅ Easy to set up — no domain/SSL needed</li>
                <li>✅ Great for local development & testing</li>
                <li>⚠️ Slightly higher latency</li>
                <li>⚠️ Not ideal for production at scale</li>
              </ul>
            </div>

            <div className="bg-[#0e1621] rounded-xl border border-white/5 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-green-500/15 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-green-400" />
                </div>
                <h4 className="font-semibold">Webhook Mode</h4>
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">Production</span>
              </div>
              <p className="text-sm text-gray-400 mb-3">
                Telegram pushes updates to your server's URL using <code className="text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded">setWebhook</code>.
              </p>
              <ul className="text-xs text-gray-500 space-y-1.5">
                <li>✅ Instant message delivery</li>
                <li>✅ More efficient for production</li>
                <li>⚠️ Requires HTTPS domain</li>
                <li>⚠️ Needs proper server configuration</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Hosting Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Popular Hosting Options</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Railway", desc: "Easy deploy from GitHub", price: "Free tier available", emoji: "🚂" },
              { name: "Render", desc: "Auto-deploy web services", price: "Free tier available", emoji: "🎨" },
              { name: "Fly.io", desc: "Edge computing", price: "Free allowance", emoji: "✈️" },
              { name: "VPS (DigitalOcean)", desc: "Full control & flexibility", price: "From $4/mo", emoji: "💧" },
            ].map((host) => (
              <div
                key={host.name}
                className="bg-[#17212b] rounded-xl border border-white/5 hover:border-[#0088cc]/20 p-5 transition-all group"
              >
                <span className="text-2xl mb-3 block">{host.emoji}</span>
                <h4 className="font-semibold mb-1">{host.name}</h4>
                <p className="text-xs text-gray-400 mb-2">{host.desc}</p>
                <span className="text-xs text-[#29b6f6]">{host.price}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
