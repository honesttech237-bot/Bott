import { Bot, ExternalLink } from "lucide-react";

const resources = [
  { label: "Telegram Bot API Docs", url: "https://core.telegram.org/bots/api" },
  { label: "BotFather", url: "https://t.me/BotFather" },
  { label: "python-telegram-bot", url: "https://python-telegram-bot.org/" },
  { label: "Telegraf (Node.js)", url: "https://telegraf.js.org/" },
  { label: "grammY", url: "https://grammy.dev/" },
  { label: "aiogram", url: "https://docs.aiogram.dev/" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0a1018]">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0088cc] to-[#29b6f6] flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">
                TeleBot<span className="text-[#29b6f6]">Guide</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Your comprehensive guide to building powerful Telegram bots.
              From zero to production in minutes.
            </p>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {resources.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-[#29b6f6] transition-colors inline-flex items-center gap-1.5"
                  >
                    {r.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Start */}
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-gray-400">
              Quick Start
            </h4>
            <div className="bg-[#17212b] rounded-xl border border-white/5 p-4">
              <p className="text-sm text-gray-300 mb-3">Ready to build your bot?</p>
              <ol className="space-y-2 text-sm text-gray-400">
                <li className="flex gap-2">
                  <span className="text-[#29b6f6] font-mono text-xs mt-0.5">1.</span>
                  Open <a href="https://t.me/BotFather" className="text-[#29b6f6] hover:underline">@BotFather</a> in Telegram
                </li>
                <li className="flex gap-2">
                  <span className="text-[#29b6f6] font-mono text-xs mt-0.5">2.</span>
                  Send <code className="text-[#29b6f6] bg-[#0088cc]/10 px-1 rounded">/newbot</code>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#29b6f6] font-mono text-xs mt-0.5">3.</span>
                  Copy the API token
                </li>
                <li className="flex gap-2">
                  <span className="text-[#29b6f6] font-mono text-xs mt-0.5">4.</span>
                  Use the code examples above
                </li>
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            Built with ❤️ for the Telegram bot community
          </p>
          <p className="text-xs text-gray-500">
            Not affiliated with Telegram. This is an educational resource.
          </p>
        </div>
      </div>
    </footer>
  );
}
