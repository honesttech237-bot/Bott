import { motion } from "framer-motion";
import {
  MessageSquare,
  Keyboard,
  Image,
  CreditCard,
  Globe,
  Users,
  Bell,
  Shield,
  Gamepad2,
  Workflow,
  BrainCircuit,
  Database,
} from "lucide-react";

const features = [
  {
    icon: MessageSquare,
    title: "Rich Messages",
    description: "Send text with Markdown/HTML formatting, photos, videos, documents, stickers, and more.",
  },
  {
    icon: Keyboard,
    title: "Inline Keyboards",
    description: "Create interactive buttons, menus, and navigation flows directly within chat messages.",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description: "Accept payments from users via Telegram's built-in payment system with multiple providers.",
  },
  {
    icon: Globe,
    title: "Web Apps",
    description: "Launch mini web applications inside Telegram with the Web App API for rich UI experiences.",
  },
  {
    icon: Users,
    title: "Group Management",
    description: "Moderate groups, manage permissions, welcome new members, and fight spam automatically.",
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Send scheduled messages, alerts, and updates to users or channels on a set schedule.",
  },
  {
    icon: Image,
    title: "Media Processing",
    description: "Handle images, generate thumbnails, apply filters, or convert media formats on the fly.",
  },
  {
    icon: Shield,
    title: "Authentication",
    description: "Use Telegram Login Widget to let users authenticate on your website with their Telegram account.",
  },
  {
    icon: Gamepad2,
    title: "Games & Quizzes",
    description: "Create interactive games, polls, and quizzes to engage your community and collect feedback.",
  },
  {
    icon: Workflow,
    title: "Webhooks",
    description: "Receive real-time updates via webhooks for production deployments with instant responsiveness.",
  },
  {
    icon: BrainCircuit,
    title: "AI Integration",
    description: "Connect to OpenAI, Claude, or other AI APIs for intelligent conversations and content generation.",
  },
  {
    icon: Database,
    title: "Data Storage",
    description: "Integrate with databases like PostgreSQL, MongoDB, or Redis to persist user data and state.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            Capabilities
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            What Your Bot Can Do
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Telegram bots are incredibly powerful. Here are some of the features you can build into your bot.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group bg-[#17212b] rounded-2xl border border-white/5 hover:border-[#0088cc]/30 p-6 transition-all duration-300 hover:shadow-lg hover:shadow-[#0088cc]/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#0088cc]/20 to-[#29b6f6]/10 flex items-center justify-center mb-4 group-hover:from-[#0088cc]/30 group-hover:to-[#29b6f6]/20 transition-colors">
                <feature.icon className="w-5 h-5 text-[#29b6f6]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
