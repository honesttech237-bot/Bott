import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";

const tabs = [
  {
    id: "python",
    label: "🐍 Python",
    language: "python-telegram-bot",
    code: `# Install: pip install python-telegram-bot
import os
from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import (
    Application, CommandHandler, MessageHandler,
    CallbackQueryHandler, filters
)

TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")

async def start(update: Update, context):
    """Send a welcome message with inline keyboard."""
    keyboard = [
        [InlineKeyboardButton("📊 Stats", callback_data="stats"),
         InlineKeyboardButton("❓ Help", callback_data="help")],
        [InlineKeyboardButton("🌐 Visit Website", url="https://example.com")]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(
        "👋 Welcome to MyBot!\\n\\n"
        "I can help you with many things. "
        "Choose an option below or send me a message!",
        reply_markup=reply_markup
    )

async def handle_message(update: Update, context):
    """Echo the user's message."""
    text = update.message.text
    await update.message.reply_text(f"You said: {text}")

async def button_callback(update: Update, context):
    """Handle inline keyboard button presses."""
    query = update.callback_query
    await query.answer()
    
    if query.data == "stats":
        await query.edit_message_text("📊 Here are your stats...")
    elif query.data == "help":
        await query.edit_message_text("❓ Available commands:\\n/start - Start\\n/help - Help")

def main():
    app = Application.builder().token(TOKEN).build()
    
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CallbackQueryHandler(button_callback))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_message))
    
    print("🤖 Bot is running...")
    app.run_polling()

if __name__ == "__main__":
    main()`,
  },
  {
    id: "nodejs",
    label: "🟢 Node.js",
    language: "Telegraf",
    code: `// Install: npm install telegraf dotenv
const { Telegraf, Markup } = require('telegraf');
require('dotenv').config();

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// /start command with inline keyboard
bot.start((ctx) => {
  ctx.reply(
    '👋 Welcome to MyBot!\\n\\n' +
    'I can help you with many things. ' +
    'Choose an option below or send me a message!',
    Markup.inlineKeyboard([
      [
        Markup.button.callback('📊 Stats', 'stats'),
        Markup.button.callback('❓ Help', 'help'),
      ],
      [Markup.button.url('🌐 Visit Website', 'https://example.com')],
    ])
  );
});

// Handle button callbacks
bot.action('stats', (ctx) => {
  ctx.answerCbQuery();
  ctx.editMessageText('📊 Here are your stats...');
});

bot.action('help', (ctx) => {
  ctx.answerCbQuery();
  ctx.editMessageText('❓ Available commands:\\n/start - Start\\n/help - Help');
});

// Echo messages
bot.on('text', (ctx) => {
  ctx.reply(\`You said: \${ctx.message.text}\`);
});

// Error handling
bot.catch((err, ctx) => {
  console.error(\`Error for \${ctx.updateType}\`, err);
});

// Launch the bot
bot.launch();
console.log('🤖 Bot is running...');

// Graceful shutdown
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));`,
  },
  {
    id: "grammy",
    label: "⚡ grammY",
    language: "grammY (TypeScript)",
    code: `// Install: npm install grammy dotenv
import { Bot, InlineKeyboard } from "grammy";
import "dotenv/config";

const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN!);

// /start command
bot.command("start", async (ctx) => {
  const keyboard = new InlineKeyboard()
    .text("📊 Stats", "stats")
    .text("❓ Help", "help")
    .row()
    .url("🌐 Visit Website", "https://example.com");

  await ctx.reply(
    "👋 Welcome to MyBot!\\n\\n" +
    "I can help you with many things. " +
    "Choose an option below!",
    { reply_markup: keyboard }
  );
});

// Handle callbacks
bot.callbackQuery("stats", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText("📊 Here are your stats...");
});

bot.callbackQuery("help", async (ctx) => {
  await ctx.answerCallbackQuery();
  await ctx.editMessageText(
    "❓ Commands:\\n/start - Start\\n/help - Help"
  );
});

// Echo messages
bot.on("message:text", async (ctx) => {
  await ctx.reply(\`You said: \${ctx.message.text}\`);
});

// Error handling
bot.catch((err) => {
  console.error("Bot error:", err);
});

// Start the bot
bot.start();
console.log("🤖 Bot is running...");`,
  },
  {
    id: "aiogram",
    label: "🔄 aiogram",
    language: "aiogram (async Python)",
    code: `# Install: pip install aiogram
import os
import asyncio
from aiogram import Bot, Dispatcher, types, F
from aiogram.filters import CommandStart
from aiogram.types import InlineKeyboardMarkup, InlineKeyboardButton

TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")

bot = Bot(token=TOKEN)
dp = Dispatcher()

@dp.message(CommandStart())
async def start_handler(message: types.Message):
    """Handle /start command."""
    keyboard = InlineKeyboardMarkup(inline_keyboard=[
        [
            InlineKeyboardButton(text="📊 Stats", callback_data="stats"),
            InlineKeyboardButton(text="❓ Help", callback_data="help"),
        ],
        [
            InlineKeyboardButton(
                text="🌐 Visit Website",
                url="https://example.com"
            ),
        ],
    ])
    
    await message.answer(
        "👋 Welcome to MyBot!\\n\\n"
        "I can help you with many things. "
        "Choose an option below!",
        reply_markup=keyboard,
    )

@dp.callback_query(F.data == "stats")
async def stats_callback(callback: types.CallbackQuery):
    await callback.answer()
    await callback.message.edit_text("📊 Here are your stats...")

@dp.callback_query(F.data == "help")
async def help_callback(callback: types.CallbackQuery):
    await callback.answer()
    await callback.message.edit_text("❓ Commands:\\n/start\\n/help")

@dp.message(F.text)
async def echo_handler(message: types.Message):
    await message.answer(f"You said: {message.text}")

async def main():
    print("🤖 Bot is running...")
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())`,
  },
];

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between px-4 py-2 bg-[#0d1117] rounded-t-xl border border-white/5 border-b-0">
        <span className="text-xs text-gray-500 font-mono">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs text-gray-400 hover:text-white hover:bg-white/10 transition"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-[#0d1117] rounded-b-xl border border-white/5 border-t-0 p-4 overflow-x-auto">
        <code className="text-sm text-gray-300 font-mono whitespace-pre">{code}</code>
      </pre>
    </div>
  );
}

export default function CodeExamples() {
  const [activeTab, setActiveTab] = useState("python");
  const activeExample = tabs.find((t) => t.id === activeTab)!;

  return (
    <section id="code" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0088cc]/5 to-transparent" />
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-4">
            Ready-to-Use Code
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Copy, Paste, Run
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Complete bot examples in popular frameworks. Just add your token and you're ready to go.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-[#0088cc] text-white shadow-lg shadow-[#0088cc]/25"
                    : "bg-[#17212b] text-gray-400 hover:text-white hover:bg-[#1e2c3a] border border-white/5"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Code */}
          <CodeBlock code={activeExample.code} language={activeExample.language} />
        </motion.div>
      </div>
    </section>
  );
}
