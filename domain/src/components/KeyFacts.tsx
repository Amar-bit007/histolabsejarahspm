import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Sparkles } from "lucide-react";
import type { Topic } from "@/data/topics";

// Visual "Fakta Pantas" cards derived from the topic's existing data:
// - First timeline year (Tahun Penting)
// - Number of timeline events (Peristiwa)
// - Number of flashcards (Istilah)
// - Topic emoji (Tema)
//
// This gives learners a quick at-a-glance visual summary before diving in.

const facts = (topic: Topic) => [
  {
    icon: Calendar,
    label: "Tahun penting",
    value: topic.timeline[0]?.year ?? "—",
    bg: "bg-primary text-primary-foreground",
  },
  {
    icon: MapPin,
    label: "Peristiwa",
    value: `${topic.timeline.length}`,
    bg: "bg-secondary text-secondary-foreground",
  },
  {
    icon: Users,
    label: "Istilah utama",
    value: `${topic.flashcards.length}`,
    bg: "bg-accent text-accent-foreground",
  },
  {
    icon: Sparkles,
    label: "Tingkatan",
    value: `${topic.form}`,
    bg: "bg-card",
  },
];

export function KeyFacts({ topic }: { topic: Topic }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {facts(topic).map((f, i) => (
        <motion.div
          key={f.label}
          initial={{ opacity: 0, y: 16, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: i * 0.08, type: "spring", stiffness: 220, damping: 18 }}
          whileHover={{ y: -4, rotate: 1 }}
          className={`chunky-card flex flex-col gap-1 p-3 ${f.bg}`}
        >
          <f.icon className="h-4 w-4 opacity-80" />
          <div className="font-display text-2xl leading-none">{f.value}</div>
          <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">{f.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
