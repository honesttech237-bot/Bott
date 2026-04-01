import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Is it free to create a Telegram bot?",
    answer:
      "Yes! Creating a bot via BotFather is completely free. Telegram doesn't charge for the Bot API. Your only costs are hosting (many free options exist) and any third-party services you integrate (like AI APIs or databases).",
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "Basic programming knowledge is needed to build a custom bot. Python and JavaScript/Node.js are the most popular choices with excellent libraries and tutorials. However, there are also no-code platforms like ManyBot, Chatfuel, and BotMother that let you create simple bots without coding.",
  },
  {
    question: "How many users can my bot handle?",
    answer:
      "The Telegram Bot API itself is highly scalable. Your bot can technically serve millions of users. The limiting factor is usually your server capacity and how you handle the incoming requests. Using webhooks, async processing, and proper database design helps scale to millions.",
  },
  {
    question: "Can my bot send messages to users proactively?",
    answer:
      "Yes, but only to users who have started a conversation with your bot (sent /start). You cannot message users who haven't interacted with your bot. For channels, your bot needs to be an admin. Rate limits apply: ~30 messages/second globally, 1/second per chat.",
  },
  {
    question: "What's the difference between polling and webhooks?",
    answer:
      "Polling means your bot periodically asks Telegram for new updates (good for development). Webhooks mean Telegram pushes updates to your server instantly when they arrive (better for production). Webhooks require an HTTPS URL, while polling works anywhere.",
  },
  {
    question: "Can I accept payments through my bot?",
    answer:
      "Yes! Telegram supports built-in payments through providers like Stripe, YooMoney, and others. Users can pay directly within the chat. You can also integrate external payment systems via links or Web Apps for more custom payment flows.",
  },
  {
    question: "How do I add AI/ChatGPT to my bot?",
    answer:
      "Integrate any AI API (OpenAI, Anthropic Claude, Google Gemini, etc.) into your bot's message handler. When a user sends a message, forward it to the AI API, get the response, and send it back. Add conversation history for context-aware responses.",
  },
  {
    question: "Can my bot work in groups and channels?",
    answer:
      "Absolutely! Bots can be added to groups where they can moderate, respond to commands, and interact with members. For channels, bots can post messages as admins. Use BotFather's /setjoingroups and privacy mode settings to configure group behavior.",
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      className="border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-colors"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="font-semibold pr-4">{faq.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <p className="px-5 pb-5 text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
      </div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-4">
            <HelpCircle className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Common Questions
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to know about building Telegram bots.
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
