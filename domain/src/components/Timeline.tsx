import { motion } from "framer-motion";
import type { TimelineEvent } from "@/data/topics";

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ transformOrigin: "top" }}
        className="absolute left-[18px] top-2 bottom-2 w-1 rounded bg-gradient-to-b from-primary via-secondary to-accent sm:left-1/2 sm:-translate-x-1/2"
      />
      <ol className="space-y-6">
        {events.map((e, i) => {
          const right = i % 2 === 1;
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: right ? 40 : -40, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ type: "spring", stiffness: 200, damping: 22, delay: i * 0.08 }}
              className="relative grid sm:grid-cols-2 sm:gap-8"
            >
              <div className={`hidden sm:block ${right ? "order-1" : ""}`} />
              <div className={`relative pl-12 sm:pl-0 ${right ? "sm:pl-8" : "sm:pr-8 sm:text-right"}`}>
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className={`absolute top-2 grid h-9 w-9 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground border-2 border-foreground shadow-[0_3px_0_0_oklch(0.18_0.03_270)] left-0 ${
                    right ? "sm:left-[-1.25rem]" : "sm:right-[-1.25rem] sm:left-auto"
                  }`}
                >
                  {i + 1}
                </motion.div>
                <div className="chunky-card inline-block w-full bg-card p-4 text-left">
                  <div className="text-xs font-bold uppercase tracking-widest text-primary">{e.year}</div>
                  <div className="mt-1 font-display text-xl">{e.title}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{e.description}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
